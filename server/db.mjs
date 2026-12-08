import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { Pool } from 'pg';
import {
  DIAGNOSTIK_KOGNITIF_QUESTIONS,
  DIAGNOSTIK_NON_KOGNITIF_QUESTIONS,
} from './seedDiagnostik.mjs';
import { SUMATIF_QUESTIONS } from './seedSumatif.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const POSTGRES_URL =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.NEON_DATABASE_URL ||
  '';

export const DB_DRIVER = POSTGRES_URL ? 'postgres' : 'sqlite';

let pgPool = null;
let sqliteDb = null;
let initPromise = null;

function toSqliteQuery(sql, params = []) {
  const bound = [];
  const converted = sql.replace(/\$(\d+)/g, (_, idxStr) => {
    const val = params[Number(idxStr) - 1];
    if (val === undefined) bound.push(null);
    else if (typeof val === 'boolean') bound.push(val ? 1 : 0);
    else bound.push(val);
    return '?';
  });
  return { sql: converted, params: bound };
}

function normalizePgParams(params = []) {
  return params.map((v) => (v === undefined ? null : v));
}

async function getBackend() {
  if (DB_DRIVER === 'postgres') {
    if (!pgPool) {
      const isLocal =
        POSTGRES_URL.includes('localhost') || POSTGRES_URL.includes('127.0.0.1');
      pgPool = new Pool({
        connectionString: POSTGRES_URL,
        max: 5,
        idleTimeoutMillis: 15000,
        connectionTimeoutMillis: 10000,
        ssl: isLocal ? false : { rejectUnauthorized: false },
      });
    }
    return { kind: 'postgres', pool: pgPool };
  }

  if (!sqliteDb) {
    const { DatabaseSync } = await import('node:sqlite');
    const dataDir = path.join(__dirname, 'data');
    fs.mkdirSync(dataDir, { recursive: true });
    const dbPath = path.join(dataDir, 'fisika_cbt.sqlite');
    sqliteDb = new DatabaseSync(dbPath);
    sqliteDb.exec('PRAGMA journal_mode = WAL;');
    sqliteDb.exec('PRAGMA foreign_keys = ON;');
  }
  return { kind: 'sqlite', db: sqliteDb };
}

export async function queryAll(sql, params = []) {
  const backend = await getBackend();
  if (backend.kind === 'postgres') {
    const res = await backend.pool.query(sql, normalizePgParams(params));
    return res.rows;
  }
  const q = toSqliteQuery(sql, params);
  return backend.db.prepare(q.sql).all(...q.params);
}

export async function queryOne(sql, params = []) {
  const rows = await queryAll(sql, params);
  return rows[0] || null;
}

export async function execute(sql, params = []) {
  const backend = await getBackend();
  if (backend.kind === 'postgres') {
    const res = await backend.pool.query(sql, normalizePgParams(params));
    return { rowCount: res.rowCount || 0 };
  }
  const q = toSqliteQuery(sql, params);
  const info = backend.db.prepare(q.sql).run(...q.params);
  return { rowCount: Number(info.changes || 0) };
}

export async function insertRow(sql, params = []) {
  const backend = await getBackend();
  if (backend.kind === 'postgres') {
    const pgSql = /\breturning\b/i.test(sql) ? sql : `${sql.trim()} RETURNING id`;
    const res = await backend.pool.query(pgSql, normalizePgParams(params));
    return Number(res.rows[0]?.id || 0);
  }
  const q = toSqliteQuery(sql, params);
  const info = backend.db.prepare(q.sql).run(...q.params);
  return Number(info.lastInsertRowid || 0);
}

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const derived = scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return timingSafeEqual(derived, keyBuf);
}

export function createSessionToken() {
  return randomBytes(32).toString('hex');
}

async function runSchemaAndSeedPostgres(pool) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(748291)');

    await client.query(`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value_json TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS teachers (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        display_name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY,
        role TEXT NOT NULL,
        user_id INTEGER,
        payload_json TEXT,
        created_at TEXT NOT NULL,
        expires_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS assessments (
        id SERIAL PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        subtitle TEXT NOT NULL,
        assessment_type TEXT NOT NULL,
        duration_minutes INTEGER NOT NULL,
        token_code TEXT NOT NULL,
        is_active INTEGER NOT NULL DEFAULT 1,
        show_explanation INTEGER NOT NULL DEFAULT 1,
        instructions TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS questions (
        id SERIAL PRIMARY KEY,
        assessment_id INTEGER NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
        order_index INTEGER NOT NULL,
        tp_code TEXT NOT NULL,
        iktp_code TEXT NOT NULL,
        cognitive_level TEXT NOT NULL,
        question_type TEXT NOT NULL DEFAULT 'mcq',
        prompt TEXT NOT NULL,
        table_json TEXT,
        images_json TEXT,
        options_json TEXT NOT NULL,
        correct_key TEXT,
        explanation TEXT,
        misconceptions_json TEXT
      );

      CREATE TABLE IF NOT EXISTS submissions (
        id SERIAL PRIMARY KEY,
        assessment_id INTEGER NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
        student_name TEXT NOT NULL,
        student_nis TEXT NOT NULL,
        student_class TEXT NOT NULL,
        answers_json TEXT NOT NULL,
        score DOUBLE PRECISION NOT NULL,
        max_score DOUBLE PRECISION NOT NULL,
        percentage DOUBLE PRECISION NOT NULL,
        category TEXT NOT NULL,
        duration_seconds INTEGER NOT NULL DEFAULT 0,
        result_json TEXT NOT NULL,
        submitted_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS uploaded_images (
        filename TEXT PRIMARY KEY,
        mime_type TEXT NOT NULL,
        data BYTEA NOT NULL,
        created_at TEXT NOT NULL
      );
    `);

    await seedDefaultsWithRunner({
      queryOne: async (sql, params) => (await client.query(sql, params)).rows[0] || null,
      execute: async (sql, params) => client.query(sql, params),
      insertRow: async (sql, params) => {
        const res = await client.query(`${sql.trim()} RETURNING id`, params);
        return Number(res.rows[0]?.id || 0);
      },
    });

    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

async function runSchemaAndSeedSqlite(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS teachers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      display_name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      role TEXT NOT NULL,
      user_id INTEGER,
      payload_json TEXT,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS assessments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      assessment_type TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL,
      token_code TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      show_explanation INTEGER NOT NULL DEFAULT 1,
      instructions TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      assessment_id INTEGER NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
      order_index INTEGER NOT NULL,
      tp_code TEXT NOT NULL,
      iktp_code TEXT NOT NULL,
      cognitive_level TEXT NOT NULL,
      question_type TEXT NOT NULL DEFAULT 'mcq',
      prompt TEXT NOT NULL,
      table_json TEXT,
      images_json TEXT,
      options_json TEXT NOT NULL,
      correct_key TEXT,
      explanation TEXT,
      misconceptions_json TEXT
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      assessment_id INTEGER NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
      student_name TEXT NOT NULL,
      student_nis TEXT NOT NULL,
      student_class TEXT NOT NULL,
      answers_json TEXT NOT NULL,
      score REAL NOT NULL,
      max_score REAL NOT NULL,
      percentage REAL NOT NULL,
      category TEXT NOT NULL,
      duration_seconds INTEGER NOT NULL DEFAULT 0,
      result_json TEXT NOT NULL,
      submitted_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS uploaded_images (
      filename TEXT PRIMARY KEY,
      mime_type TEXT NOT NULL,
      data BLOB NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  await seedDefaultsWithRunner({
    queryOne: async (sql, params) => {
      const q = toSqliteQuery(sql, params);
      return db.prepare(q.sql).get(...q.params) || null;
    },
    execute: async (sql, params) => {
      const q = toSqliteQuery(sql, params);
      db.prepare(q.sql).run(...q.params);
    },
    insertRow: async (sql, params) => {
      const q = toSqliteQuery(sql, params);
      const info = db.prepare(q.sql).run(...q.params);
      return Number(info.lastInsertRowid || 0);
    },
  });
}

async function seedDefaultsWithRunner(runner) {
  const now = new Date().toISOString();

  const defaultSettings = {
    appName: 'FisikaCBT',
    schoolName: 'SMA Fase F - Evaluasi Pembelajaran Fisika',
    subjectLabel: 'Fisika Fase F: Rangkaian Listrik',
    classes: ['XI Fisika 1', 'XI Fisika 2', 'XI Fisika 3', 'XII Fisika 1'],
    readyThreshold: 75,
    partialThreshold: 50,
    kktpThresholds: {
      layak: 26,
      cakap: 51,
      mahir: 76,
    },
  };

  for (const [key, val] of Object.entries(defaultSettings)) {
    await runner.execute(
      `INSERT INTO settings (key, value_json) VALUES ($1, $2)
       ON CONFLICT (key) DO NOTHING`,
      [key, JSON.stringify(val)]
    );
  }

  const existingSchool = await runner.queryOne(
    'SELECT value_json FROM settings WHERE key = $1',
    ['schoolName']
  );
  if (
    existingSchool &&
    existingSchool.value_json === JSON.stringify('SMA Fase F - Laboratorium Evaluasi Fisika')
  ) {
    await runner.execute(
      'UPDATE settings SET value_json = $1 WHERE key = $2',
      [JSON.stringify('SMA Fase F - Evaluasi Pembelajaran Fisika'), 'schoolName']
    );
  }

  const teacherRow = await runner.queryOne('SELECT COUNT(*) AS cnt FROM teachers');
  if (Number(teacherRow?.cnt || 0) === 0) {
    await runner.execute(
      `INSERT INTO teachers (username, display_name, password_hash, created_at)
       VALUES ($1, $2, $3, $4)`,
      ['guru', 'Guru Fisika', hashPassword('fisika123'), now]
    );
  }

  const asmtRow = await runner.queryOne('SELECT COUNT(*) AS cnt FROM assessments');
  if (Number(asmtRow?.cnt || 0) === 0) {
    const seedPackages = [
      {
        slug: 'diagnostik',
        title: 'Asesmen Diagnostik Fisika Fase F',
        subtitle:
          'Bagian I: Diagnostik Kognitif Prasyarat (19 PG) & Bagian II: Diagnostik Non-Kognitif (5 Angket)',
        assessmentType: 'diagnostik',
        durationMinutes: 40,
        tokenCode: 'DIAGNOSTIK',
        isActive: 1,
        showExplanation: 1,
        instructions:
          'Asesmen ini terdiri atas 2 bagian: Bagian I (No. 1-19) mengukur penguasaan materi prasyarat (Benar = 1, Salah/Kosong = 0), dan Bagian II (No. 20-24) merupakan angket penilaian diri minat, motivasi, pengalaman, kepercayaan diri, serta dukungan belajar (tidak ada jawaban benar atau salah).',
        questions: [
          ...DIAGNOSTIK_KOGNITIF_QUESTIONS,
          ...DIAGNOSTIK_NON_KOGNITIF_QUESTIONS.map((q, idx) => ({
            ...q,
            orderIndex: DIAGNOSTIK_KOGNITIF_QUESTIONS.length + idx + 1,
          })),
        ],
      },
      {
        slug: 'asesmen-sumatif',
        title: 'Asesmen Sumatif Rangkaian Listrik',
        subtitle: 'Evaluasi Ketercapaian Tujuan Pembelajaran TP 1 sampai TP 8 (30 Butir PG)',
        assessmentType: 'sumatif',
        durationMinutes: 60,
        tokenCode: 'SUMATIF',
        isActive: 1,
        showExplanation: 1,
        instructions:
          'Bacalah setiap soal, tabel pengukuran, dan skema rangkaian dengan teliti sebelum memilih jawaban terbaik (A, B, C, D, atau E). Sistem menghitung nilai akhir (0 sampai 100) serta capaian KKTP per Tujuan Pembelajaran segera setelah kamu mengumpulkan ujian.',
        questions: SUMATIF_QUESTIONS,
      },
    ];

    for (const pkg of seedPackages) {
      const assessmentId = await runner.insertRow(
        `INSERT INTO assessments (
          slug, title, subtitle, assessment_type, duration_minutes,
          token_code, is_active, show_explanation, instructions, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          pkg.slug,
          pkg.title,
          pkg.subtitle,
          pkg.assessmentType,
          pkg.durationMinutes,
          pkg.tokenCode,
          pkg.isActive,
          pkg.showExplanation,
          pkg.instructions,
          now,
        ]
      );

      for (const q of pkg.questions) {
        await runner.execute(
          `INSERT INTO questions (
            assessment_id, order_index, tp_code, iktp_code, cognitive_level,
            question_type, prompt, table_json, images_json, options_json,
            correct_key, explanation, misconceptions_json
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
          [
            assessmentId,
            q.orderIndex,
            q.tpCode,
            q.iktpCode,
            q.cognitiveLevel,
            q.questionType || 'mcq',
            q.prompt,
            q.tableData ? JSON.stringify(q.tableData) : null,
            q.images ? JSON.stringify(q.images) : null,
            JSON.stringify(q.options),
            q.correctKey || null,
            q.explanation || '',
            JSON.stringify(q.misconceptions || {}),
          ]
        );
      }
    }
  } else {
    // Migrate legacy split diagnostic assessments into a single combined 'diagnostik' package if present.
    const mergedPkg = await runner.queryOne(
      'SELECT id FROM assessments WHERE slug = $1',
      ['diagnostik']
    );
    const oldKog = await runner.queryOne(
      'SELECT id FROM assessments WHERE slug = $1',
      ['diagnostik-kognitif']
    );
    const oldNon = await runner.queryOne(
      'SELECT id FROM assessments WHERE slug = $1',
      ['diagnostik-non-kognitif']
    );

    if (!mergedPkg && oldKog) {
      const targetId = Number(oldKog.id);
      await runner.execute(
        `UPDATE assessments
         SET slug = $1, title = $2, subtitle = $3, assessment_type = $4,
             duration_minutes = $5, token_code = $6, instructions = $7, updated_at = $8
         WHERE id = $9`,
        [
          'diagnostik',
          'Asesmen Diagnostik Fisika Fase F',
          'Bagian I: Diagnostik Kognitif Prasyarat (19 PG) & Bagian II: Diagnostik Non-Kognitif (5 Angket)',
          'diagnostik',
          40,
          'DIAGNOSTIK',
          'Asesmen ini terdiri atas 2 bagian: Bagian I (No. 1-19) mengukur penguasaan materi prasyarat (Benar = 1, Salah/Kosong = 0), dan Bagian II (No. 20-24) merupakan angket penilaian diri minat, motivasi, pengalaman, kepercayaan diri, serta dukungan belajar (tidak ada jawaban benar atau salah).',
          now,
          targetId,
        ]
      );

      const maxRow = await runner.queryOne(
        'SELECT COALESCE(MAX(order_index), 0) AS max_idx FROM questions WHERE assessment_id = $1',
        [targetId]
      );
      let nextIdx = Number(maxRow?.max_idx || 0);

      if (oldNon) {
        await runner.execute(
          `UPDATE questions
           SET assessment_id = $1, order_index = order_index + $2
           WHERE assessment_id = $3`,
          [targetId, nextIdx, Number(oldNon.id)]
        );
        await runner.execute('DELETE FROM assessments WHERE id = $1', [Number(oldNon.id)]);
      } else {
        for (const q of DIAGNOSTIK_NON_KOGNITIF_QUESTIONS) {
          nextIdx += 1;
          await runner.execute(
            `INSERT INTO questions (
              assessment_id, order_index, tp_code, iktp_code, cognitive_level,
              question_type, prompt, table_json, images_json, options_json,
              correct_key, explanation, misconceptions_json
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
            [
              targetId,
              nextIdx,
              q.tpCode,
              q.iktpCode,
              q.cognitiveLevel,
              q.questionType || 'likert',
              q.prompt,
              null,
              null,
              JSON.stringify(q.options),
              null,
              q.explanation || '',
              JSON.stringify({}),
            ]
          );
        }
      }
    }
  }
}

export async function ensureDbReady() {
  if (!initPromise) {
    initPromise = (async () => {
      const backend = await getBackend();
      if (backend.kind === 'postgres') {
        await runSchemaAndSeedPostgres(backend.pool);
      } else {
        await runSchemaAndSeedSqlite(backend.db);
      }
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export async function getAllSettings() {
  const rows = await queryAll('SELECT key, value_json FROM settings');
  const out = {};
  for (const row of rows) {
    try {
      out[row.key] = JSON.parse(row.value_json);
    } catch {
      out[row.key] = row.value_json;
    }
  }
  return out;
}

export async function saveSetting(key, value) {
  await execute(
    `INSERT INTO settings (key, value_json) VALUES ($1, $2)
     ON CONFLICT (key) DO UPDATE SET value_json = excluded.value_json`,
    [key, JSON.stringify(value)]
  );
}

export function parseQuestionRow(row, includeSecrets = false) {
  const base = {
    id: Number(row.id),
    assessment_id: Number(row.assessment_id),
    order_index: Number(row.order_index),
    tp_code: row.tp_code,
    iktp_code: row.iktp_code,
    cognitive_level: row.cognitive_level,
    question_type: row.question_type,
    prompt: row.prompt,
    table_data: row.table_json ? JSON.parse(row.table_json) : null,
    images: row.images_json ? JSON.parse(row.images_json) : [],
    options: row.options_json ? JSON.parse(row.options_json) : [],
  };

  if (includeSecrets) {
    base.correct_key = row.correct_key;
    base.explanation = row.explanation || '';
    base.misconceptions = row.misconceptions_json
      ? JSON.parse(row.misconceptions_json)
      : {};
  }
  return base;
}

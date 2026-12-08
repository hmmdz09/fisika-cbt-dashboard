import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DIAGNOSTIK_KOGNITIF_QUESTIONS,
  DIAGNOSTIK_NON_KOGNITIF_QUESTIONS,
} from './seedDiagnostik.mjs';
import { SUMATIF_QUESTIONS } from './seedSumatif.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, 'fisika_cbt.sqlite');
export const db = new DatabaseSync(DB_PATH);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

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

function initializeSchema() {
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
  `);
}

function seedDefaults() {
  const now = new Date().toISOString();

  const defaultSettings = {
    appName: 'FisikaCBT',
    schoolName: 'SMA Fase F - Laboratorium Evaluasi Fisika',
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

  const getSetting = db.prepare('SELECT key FROM settings WHERE key = ?');
  const insertSetting = db.prepare(
    'INSERT INTO settings (key, value_json) VALUES (?, ?)'
  );
  for (const [key, val] of Object.entries(defaultSettings)) {
    if (!getSetting.get(key)) {
      insertSetting.run(key, JSON.stringify(val));
    }
  }

  const teacherCount = db.prepare('SELECT COUNT(*) AS cnt FROM teachers').get().cnt;
  if (teacherCount === 0) {
    db.prepare(
      'INSERT INTO teachers (username, display_name, password_hash, created_at) VALUES (?, ?, ?, ?)'
    ).run('guru', 'Guru Fisika', hashPassword('fisika123'), now);
  }

  const assessmentCount = db
    .prepare('SELECT COUNT(*) AS cnt FROM assessments')
    .get().cnt;

  if (assessmentCount === 0) {
    const insertAssessment = db.prepare(`
      INSERT INTO assessments (
        slug, title, subtitle, assessment_type, duration_minutes,
        token_code, is_active, show_explanation, instructions, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertQuestion = db.prepare(`
      INSERT INTO questions (
        assessment_id, order_index, tp_code, iktp_code, cognitive_level,
        question_type, prompt, table_json, images_json, options_json,
        correct_key, explanation, misconceptions_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedPackages = [
      {
        slug: 'diagnostik-kognitif',
        title: 'Asesmen Diagnostik Kognitif',
        subtitle: 'Pemetaan Penguasaan Materi Prasyarat Rangkaian Listrik (19 Butir PG)',
        assessmentType: 'diagnostik_kognitif',
        durationMinutes: 30,
        tokenCode: 'DIAGKOG',
        isActive: 1,
        showExplanation: 1,
        instructions:
          'Pilihlah satu jawaban yang paling tepat (A, B, C, D, atau E). Setiap jawaban benar bernilai 1 dan jawaban salah atau kosong bernilai 0. Hasil asesmen ini membantu memetakan kesiapan materi prasyarat kamu sebelum mempelajari Rangkaian Listrik.',
        questions: DIAGNOSTIK_KOGNITIF_QUESTIONS,
      },
      {
        slug: 'diagnostik-non-kognitif',
        title: 'Asesmen Diagnostik Non-Kognitif',
        subtitle: 'Penilaian Diri Minat, Motivasi, Pengalaman, dan Kebutuhan Belajar (5 Pertanyaan)',
        assessmentType: 'diagnostik_non_kognitif',
        durationMinutes: 10,
        tokenCode: 'DIAGNON',
        isActive: 1,
        showExplanation: 1,
        instructions:
          'Jawablah dengan jujur sesuai kondisi dirimu sendiri. Tidak ada jawaban benar atau salah pada angket ini, dan jawabanmu digunakan agar guru dapat menyesuaikan dukungan belajar yang paling membantumu.',
        questions: DIAGNOSTIK_NON_KOGNITIF_QUESTIONS,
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
      const res = insertAssessment.run(
        pkg.slug,
        pkg.title,
        pkg.subtitle,
        pkg.assessmentType,
        pkg.durationMinutes,
        pkg.tokenCode,
        pkg.isActive,
        pkg.showExplanation,
        pkg.instructions,
        now
      );
      const assessmentId = Number(res.lastInsertRowid);

      for (const q of pkg.questions) {
        insertQuestion.run(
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
          JSON.stringify(q.misconceptions || {})
        );
      }
    }
  }
}

initializeSchema();
seedDefaults();

export function getAllSettings() {
  const rows = db.prepare('SELECT key, value_json FROM settings').all();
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

export function saveSetting(key, value) {
  db.prepare(
    `INSERT INTO settings (key, value_json) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json`
  ).run(key, JSON.stringify(value));
}

export function parseQuestionRow(row, includeSecrets = false) {
  const base = {
    id: row.id,
    assessment_id: row.assessment_id,
    order_index: row.order_index,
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

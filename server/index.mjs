import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import {
  db,
  getAllSettings,
  saveSetting,
  parseQuestionRow,
  hashPassword,
  verifyPassword,
  createSessionToken,
} from './db.mjs';
import {
  CURRICULUM_INFO,
  TP_LIST,
  KKTP_LEVEL_LABELS,
  DIAGNOSTIK_KOGNITIF_RUBRIC,
  DIAGNOSTIK_NON_KOGNITIF_RUBRIC,
} from './seedCurriculum.mjs';
import { evaluateSubmission, buildPedagogicalAnalytics } from './scoring.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const app = express();
app.use(express.json({ limit: '8mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));
app.use('/diagrams', express.static(path.join(PUBLIC_DIR, 'diagrams')));

function extractBearer(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return null;
}

function getActiveSession(req) {
  const token = extractBearer(req);
  if (!token) return null;
  const row = db
    .prepare('SELECT * FROM sessions WHERE token = ?')
    .get(token);
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    return null;
  }
  return {
    token: row.token,
    role: row.role,
    userId: row.user_id,
    payload: row.payload_json ? JSON.parse(row.payload_json) : {},
  };
}

function requireTeacher(req, res, next) {
  const session = getActiveSession(req);
  if (!session || session.role !== 'teacher') {
    return res.status(401).json({ error: 'Sesi guru tidak valid. Silakan masuk kembali.' });
  }
  const teacher = db
    .prepare('SELECT id, username, display_name FROM teachers WHERE id = ?')
    .get(session.userId);
  if (!teacher) {
    return res.status(401).json({ error: 'Akun guru tidak ditemukan.' });
  }
  req.teacher = teacher;
  req.session = session;
  return next();
}

function requireStudent(req, res, next) {
  const session = getActiveSession(req);
  if (!session || session.role !== 'student') {
    return res.status(401).json({ error: 'Sesi siswa berakhir. Silakan masuk kembali.' });
  }
  req.student = session.payload;
  req.session = session;
  return next();
}

function getStudentSubmissions(nis, className) {
  const rows = db
    .prepare(
      `SELECT s.id, s.assessment_id, s.student_name, s.student_nis, s.student_class,
              s.score, s.max_score, s.percentage, s.category, s.duration_seconds,
              s.result_json, s.submitted_at,
              a.title AS assessment_title, a.assessment_type, a.show_explanation
       FROM submissions s
       JOIN assessments a ON a.id = s.assessment_id
       WHERE LOWER(s.student_nis) = LOWER(?) AND LOWER(s.student_class) = LOWER(?)
       ORDER BY s.submitted_at DESC`
    )
    .all(nis.trim(), className.trim());

  return rows.map((r) => {
    const parsedResult = JSON.parse(r.result_json);
    if (!r.show_explanation) {
      parsedResult.itemReviews = (parsedResult.itemReviews || []).map((item) => ({
        ...item,
        correctKey: undefined,
        correctText: undefined,
        explanation: undefined,
      }));
    }
    return {
      id: r.id,
      assessmentId: r.assessment_id,
      assessmentTitle: r.assessment_title,
      assessmentType: r.assessment_type,
      studentName: r.student_name,
      studentNis: r.student_nis,
      studentClass: r.student_class,
      score: r.score,
      maxScore: r.max_score,
      percentage: r.percentage,
      category: r.category,
      durationSeconds: r.duration_seconds,
      showExplanation: Boolean(r.show_explanation),
      submittedAt: r.submitted_at,
      result: parsedResult,
    };
  });
}

app.get('/api/public/bootstrap', (_req, res) => {
  const settings = getAllSettings();
  const assessments = db
    .prepare(
      `SELECT a.id, a.slug, a.title, a.subtitle, a.assessment_type,
              a.duration_minutes, a.is_active, a.show_explanation, a.instructions,
              (SELECT COUNT(*) FROM questions q WHERE q.assessment_id = a.id) AS question_count
       FROM assessments a
       ORDER BY a.id ASC`
    )
    .all()
    .map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      subtitle: row.subtitle,
      assessmentType: row.assessment_type,
      durationMinutes: row.duration_minutes,
      isActive: Boolean(row.is_active),
      showExplanation: Boolean(row.show_explanation),
      instructions: row.instructions,
      questionCount: row.question_count,
    }));

  res.json({
    settings,
    curriculum: {
      info: CURRICULUM_INFO,
      tpList: TP_LIST,
      kktpLevels: KKTP_LEVEL_LABELS,
      diagnostikKognitifRubric: DIAGNOSTIK_KOGNITIF_RUBRIC,
      diagnostikNonKognitifRubric: DIAGNOSTIK_NON_KOGNITIF_RUBRIC,
    },
    assessments,
  });
});

app.post('/api/auth/teacher/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan kata sandi wajib diisi.' });
  }
  const teacher = db
    .prepare('SELECT * FROM teachers WHERE LOWER(username) = LOWER(?)')
    .get(String(username).trim());

  if (!teacher || !verifyPassword(String(password), teacher.password_hash)) {
    return res.status(401).json({ error: 'Username atau kata sandi guru tidak tepat.' });
  }

  const token = createSessionToken();
  const now = new Date();
  const expires = new Date(now.getTime() + 7 * 24 * 3600 * 1000);
  db.prepare(
    `INSERT INTO sessions (token, role, user_id, payload_json, created_at, expires_at)
     VALUES (?, 'teacher', ?, ?, ?, ?)`
  ).run(
    token,
    teacher.id,
    JSON.stringify({ username: teacher.username }),
    now.toISOString(),
    expires.toISOString()
  );

  return res.json({
    token,
    user: {
      role: 'teacher',
      id: teacher.id,
      username: teacher.username,
      displayName: teacher.display_name,
    },
  });
});

app.post('/api/auth/student/login', (req, res) => {
  const { name, nis, className, tokenCode } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanNis = String(nis || '').trim();
  const cleanClass = String(className || '').trim();
  const cleanToken = String(tokenCode || '').trim().toUpperCase();

  if (cleanName.length < 2) {
    return res.status(400).json({ error: 'Masukkan nama lengkap siswa (minimal 2 karakter).' });
  }
  if (!cleanNis) {
    return res.status(400).json({ error: 'Masukkan NIS atau nomor absen siswa.' });
  }
  if (!cleanClass) {
    return res.status(400).json({ error: 'Pilih kelas kamu terlebih dahulu.' });
  }

  let unlockedIds = [];
  let matchedAssessmentId = null;

  if (cleanToken) {
    const matched = db
      .prepare('SELECT id, title, is_active FROM assessments WHERE UPPER(token_code) = ?')
      .get(cleanToken);
    if (!matched) {
      return res.status(400).json({
        error: `Kode token "${cleanToken}" tidak ditemukan. Periksa kembali token dari gurumu.`,
      });
    }
    if (!matched.is_active) {
      return res.status(403).json({
        error: `Paket "${matched.title}" sedang ditutup oleh guru.`,
      });
    }
    unlockedIds = [matched.id];
    matchedAssessmentId = matched.id;
  } else {
    const prevSubs = getStudentSubmissions(cleanNis, cleanClass);
    if (prevSubs.length === 0) {
      return res.status(400).json({
        error: 'Masukkan Token Ujian dari guru untuk memulai asesmen pertamamu.',
      });
    }
  }

  const sessionToken = createSessionToken();
  const now = new Date();
  const expires = new Date(now.getTime() + 24 * 3600 * 1000);
  const payload = {
    name: cleanName,
    nis: cleanNis,
    className: cleanClass,
    unlockedIds,
  };

  db.prepare(
    `INSERT INTO sessions (token, role, user_id, payload_json, created_at, expires_at)
     VALUES (?, 'student', NULL, ?, ?, ?)`
  ).run(
    sessionToken,
    JSON.stringify(payload),
    now.toISOString(),
    expires.toISOString()
  );

  return res.json({
    token: sessionToken,
    user: {
      role: 'student',
      name: cleanName,
      nis: cleanNis,
      className: cleanClass,
      unlockedIds,
    },
    matchedAssessmentId,
    submissions: getStudentSubmissions(cleanNis, cleanClass),
  });
});

app.get('/api/auth/me', (req, res) => {
  const session = getActiveSession(req);
  if (!session) {
    return res.status(401).json({ error: 'Belum masuk.' });
  }
  if (session.role === 'teacher') {
    const teacher = db
      .prepare('SELECT id, username, display_name FROM teachers WHERE id = ?')
      .get(session.userId);
    if (!teacher) {
      return res.status(401).json({ error: 'Akun guru tidak ditemukan.' });
    }
    return res.json({
      user: {
        role: 'teacher',
        id: teacher.id,
        username: teacher.username,
        displayName: teacher.display_name,
      },
    });
  }

  const st = session.payload;
  return res.json({
    user: {
      role: 'student',
      name: st.name,
      nis: st.nis,
      className: st.className,
      unlockedIds: st.unlockedIds || [],
    },
    submissions: getStudentSubmissions(st.nis, st.className),
  });
});

app.post('/api/auth/logout', (req, res) => {
  const token = extractBearer(req);
  if (token) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  }
  res.json({ ok: true });
});

app.post('/api/student/unlock', requireStudent, (req, res) => {
  const cleanToken = String(req.body?.tokenCode || '').trim().toUpperCase();
  if (!cleanToken) {
    return res.status(400).json({ error: 'Masukkan kode token ujian.' });
  }
  const matched = db
    .prepare('SELECT id, title, is_active FROM assessments WHERE UPPER(token_code) = ?')
    .get(cleanToken);

  if (!matched) {
    return res.status(400).json({
      error: `Kode token "${cleanToken}" tidak cocok dengan paket ujian mana pun.`,
    });
  }
  if (!matched.is_active) {
    return res.status(403).json({
      error: `Paket "${matched.title}" saat ini sedang dinonaktifkan oleh guru.`,
    });
  }

  const currentUnlocked = new Set(req.student.unlockedIds || []);
  currentUnlocked.add(matched.id);
  const updatedPayload = {
    ...req.student,
    unlockedIds: Array.from(currentUnlocked),
  };

  db.prepare('UPDATE sessions SET payload_json = ? WHERE token = ?').run(
    JSON.stringify(updatedPayload),
    req.session.token
  );

  return res.json({
    assessmentId: matched.id,
    unlockedIds: updatedPayload.unlockedIds,
  });
});

app.get('/api/student/assessments/:id/start', requireStudent, (req, res) => {
  const assessmentId = Number(req.params.id);
  const unlockedIds = req.student.unlockedIds || [];
  if (!unlockedIds.includes(assessmentId)) {
    return res.status(403).json({
      error: 'Masukkan token ujian paket ini terlebih dahulu untuk membuka soal.',
    });
  }

  const assessment = db
    .prepare('SELECT * FROM assessments WHERE id = ?')
    .get(assessmentId);
  if (!assessment || !assessment.is_active) {
    return res.status(404).json({ error: 'Paket asesmen tidak ditemukan atau tidak aktif.' });
  }

  const existing = db
    .prepare(
      `SELECT id FROM submissions
       WHERE assessment_id = ? AND LOWER(student_nis) = LOWER(?) AND LOWER(student_class) = LOWER(?)`
    )
    .get(assessmentId, req.student.nis, req.student.className);

  if (existing) {
    return res.status(409).json({
      error: 'Kamu sudah mengumpulkan asesmen ini. Lihat hasilmu pada daftar riwayat nilai.',
      submissionId: existing.id,
    });
  }

  const questions = db
    .prepare(
      'SELECT * FROM questions WHERE assessment_id = ? ORDER BY order_index ASC, id ASC'
    )
    .all(assessmentId)
    .map((q) => parseQuestionRow(q, false));

  return res.json({
    assessment: {
      id: assessment.id,
      slug: assessment.slug,
      title: assessment.title,
      subtitle: assessment.subtitle,
      assessmentType: assessment.assessment_type,
      durationMinutes: assessment.duration_minutes,
      instructions: assessment.instructions,
    },
    questions,
  });
});

app.post('/api/student/assessments/:id/submit', requireStudent, (req, res) => {
  const assessmentId = Number(req.params.id);
  const unlockedIds = req.student.unlockedIds || [];
  if (!unlockedIds.includes(assessmentId)) {
    return res.status(403).json({ error: 'Akses token ujian belum terverifikasi.' });
  }

  const assessment = db
    .prepare('SELECT * FROM assessments WHERE id = ?')
    .get(assessmentId);
  if (!assessment) {
    return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
  }

  const existing = db
    .prepare(
      `SELECT id FROM submissions
       WHERE assessment_id = ? AND LOWER(student_nis) = LOWER(?) AND LOWER(student_class) = LOWER(?)`
    )
    .get(assessmentId, req.student.nis, req.student.className);

  if (existing) {
    return res.status(409).json({
      error: 'Jawaban untuk asesmen ini sudah pernah dikumpulkan.',
      submissionId: existing.id,
    });
  }

  const questions = db
    .prepare(
      'SELECT * FROM questions WHERE assessment_id = ? ORDER BY order_index ASC, id ASC'
    )
    .all(assessmentId)
    .map((q) => parseQuestionRow(q, true));

  const answers = req.body?.answers || {};
  const durationSeconds = Math.max(0, Number(req.body?.durationSeconds || 0));
  const settings = getAllSettings();
  const evaluated = evaluateSubmission(assessment, questions, answers, settings);
  const submittedAt = new Date().toISOString();

  const insertRes = db
    .prepare(
      `INSERT INTO submissions (
        assessment_id, student_name, student_nis, student_class,
        answers_json, score, max_score, percentage, category,
        duration_seconds, result_json, submitted_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      assessmentId,
      req.student.name,
      req.student.nis,
      req.student.className,
      JSON.stringify(answers),
      evaluated.score,
      evaluated.maxScore,
      evaluated.percentage,
      evaluated.category,
      durationSeconds,
      JSON.stringify(evaluated),
      submittedAt
    );

  const responseResult = JSON.parse(JSON.stringify(evaluated));
  if (!assessment.show_explanation) {
    responseResult.itemReviews = (responseResult.itemReviews || []).map((item) => ({
      ...item,
      correctKey: undefined,
      correctText: undefined,
      explanation: undefined,
    }));
  }

  return res.json({
    submission: {
      id: Number(insertRes.lastInsertRowid),
      assessmentId,
      assessmentTitle: assessment.title,
      assessmentType: assessment.assessment_type,
      studentName: req.student.name,
      studentNis: req.student.nis,
      studentClass: req.student.className,
      score: evaluated.score,
      maxScore: evaluated.maxScore,
      percentage: evaluated.percentage,
      category: evaluated.category,
      durationSeconds,
      showExplanation: Boolean(assessment.show_explanation),
      submittedAt,
      result: responseResult,
    },
  });
});

app.get('/api/teacher/overview', requireTeacher, (_req, res) => {
  const assessments = db
    .prepare(
      `SELECT a.*,
              (SELECT COUNT(*) FROM questions q WHERE q.assessment_id = a.id) AS question_count,
              (SELECT COUNT(*) FROM submissions s WHERE s.assessment_id = a.id) AS submission_count
       FROM assessments a
       ORDER BY a.id ASC`
    )
    .all()
    .map((a) => ({
      id: a.id,
      slug: a.slug,
      title: a.title,
      subtitle: a.subtitle,
      assessmentType: a.assessment_type,
      durationMinutes: a.duration_minutes,
      tokenCode: a.token_code,
      isActive: Boolean(a.is_active),
      showExplanation: Boolean(a.show_explanation),
      instructions: a.instructions,
      questionCount: a.question_count,
      submissionCount: a.submission_count,
      updatedAt: a.updated_at,
    }));

  const assessmentsById = Object.fromEntries(assessments.map((a) => [a.id, {
    ...a,
    assessment_type: a.assessmentType,
  }]));

  const rawSubs = db
    .prepare(
      `SELECT s.*, a.title AS assessment_title, a.assessment_type
       FROM submissions s
       JOIN assessments a ON a.id = s.assessment_id
       ORDER BY s.submitted_at DESC`
    )
    .all()
    .map((s) => ({
      ...s,
      result_json: JSON.parse(s.result_json),
    }));

  const uniqueStudents = new Set(
    rawSubs.map((s) => `${s.student_nis.toLowerCase()}::${s.student_class.toLowerCase()}`)
  );

  const kogSubs = rawSubs.filter((s) => s.assessment_type === 'diagnostik_kognitif');
  const sumSubs = rawSubs.filter((s) => s.assessment_type === 'sumatif');

  const avgDiagnostik =
    kogSubs.length > 0
      ? Number(
          (kogSubs.reduce((acc, s) => acc + s.percentage, 0) / kogSubs.length).toFixed(1)
        )
      : null;

  const avgSumatif =
    sumSubs.length > 0
      ? Number(
          (sumSubs.reduce((acc, s) => acc + s.percentage, 0) / sumSubs.length).toFixed(1)
        )
      : null;

  const analytics = buildPedagogicalAnalytics(rawSubs, assessmentsById);

  const recentSubmissions = rawSubs.slice(0, 10).map((s) => ({
    id: s.id,
    assessmentId: s.assessment_id,
    assessmentTitle: s.assessment_title,
    assessmentType: s.assessment_type,
    studentName: s.student_name,
    studentNis: s.student_nis,
    studentClass: s.student_class,
    score: s.score,
    maxScore: s.max_score,
    percentage: s.percentage,
    category: s.category,
    durationSeconds: s.duration_seconds,
    submittedAt: s.submitted_at,
  }));

  res.json({
    assessments,
    stats: {
      totalSubmissions: rawSubs.length,
      uniqueStudents: uniqueStudents.size,
      avgDiagnostik,
      avgSumatif,
      activeAssessments: assessments.filter((a) => a.isActive).length,
      totalAssessments: assessments.length,
    },
    recentSubmissions,
    analytics,
  });
});

app.put('/api/teacher/assessments/:id', requireTeacher, (req, res) => {
  const id = Number(req.params.id);
  const current = db.prepare('SELECT * FROM assessments WHERE id = ?').get(id);
  if (!current) {
    return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
  }

  const title = String(req.body?.title ?? current.title).trim();
  const subtitle = String(req.body?.subtitle ?? current.subtitle).trim();
  const durationMinutes = Math.max(
    1,
    Number(req.body?.durationMinutes ?? current.duration_minutes)
  );
  const tokenCode = String(req.body?.tokenCode ?? current.token_code)
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '');
  const isActive =
    req.body?.isActive !== undefined ? (req.body.isActive ? 1 : 0) : current.is_active;
  const showExplanation =
    req.body?.showExplanation !== undefined
      ? req.body.showExplanation
        ? 1
        : 0
      : current.show_explanation;
  const instructions = String(req.body?.instructions ?? current.instructions).trim();

  if (!tokenCode || tokenCode.length < 3) {
    return res.status(400).json({ error: 'Kode token minimal terdiri atas 3 karakter.' });
  }

  const duplicateToken = db
    .prepare('SELECT id, title FROM assessments WHERE UPPER(token_code) = ? AND id != ?')
    .get(tokenCode, id);
  if (duplicateToken) {
    return res.status(400).json({
      error: `Token "${tokenCode}" sudah dipakai oleh "${duplicateToken.title}". Gunakan kode berbeda agar tidak bentrok.`,
    });
  }

  const now = new Date().toISOString();
  db.prepare(
    `UPDATE assessments
     SET title = ?, subtitle = ?, duration_minutes = ?, token_code = ?,
         is_active = ?, show_explanation = ?, instructions = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    title,
    subtitle,
    durationMinutes,
    tokenCode,
    isActive,
    showExplanation,
    instructions,
    now,
    id
  );

  return res.json({ ok: true, updatedAt: now });
});

app.get('/api/teacher/assessments/:id/questions', requireTeacher, (req, res) => {
  const id = Number(req.params.id);
  const assessment = db.prepare('SELECT * FROM assessments WHERE id = ?').get(id);
  if (!assessment) {
    return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
  }
  const questions = db
    .prepare('SELECT * FROM questions WHERE assessment_id = ? ORDER BY order_index ASC, id ASC')
    .all(id)
    .map((q) => parseQuestionRow(q, true));

  return res.json({
    assessment: {
      id: assessment.id,
      title: assessment.title,
      assessmentType: assessment.assessment_type,
      durationMinutes: assessment.duration_minutes,
      tokenCode: assessment.token_code,
    },
    questions,
  });
});

app.post('/api/teacher/assessments/:id/questions', requireTeacher, (req, res) => {
  const assessmentId = Number(req.params.id);
  const assessment = db.prepare('SELECT * FROM assessments WHERE id = ?').get(assessmentId);
  if (!assessment) {
    return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
  }

  const maxRow = db
    .prepare('SELECT COALESCE(MAX(order_index), 0) AS max_idx FROM questions WHERE assessment_id = ?')
    .get(assessmentId);

  const b = req.body || {};
  const prompt = String(b.prompt || '').trim();
  if (!prompt) {
    return res.status(400).json({ error: 'Teks pertanyaan wajib diisi.' });
  }
  const options = Array.isArray(b.options) ? b.options : [];
  if (options.length < 2) {
    return res.status(400).json({ error: 'Minimal terdapat 2 pilihan jawaban.' });
  }

  const nextIndex = Number(maxRow.max_idx) + 1;
  const result = db
    .prepare(
      `INSERT INTO questions (
        assessment_id, order_index, tp_code, iktp_code, cognitive_level,
        question_type, prompt, table_json, images_json, options_json,
        correct_key, explanation, misconceptions_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      assessmentId,
      nextIndex,
      String(b.tp_code || 'TP 1').trim(),
      String(b.iktp_code || 'IKTP').trim(),
      String(b.cognitive_level || 'C3').trim(),
      String(b.question_type || 'mcq').trim(),
      prompt,
      b.table_data ? JSON.stringify(b.table_data) : null,
      Array.isArray(b.images) && b.images.length > 0 ? JSON.stringify(b.images) : null,
      JSON.stringify(options),
      b.correct_key ? String(b.correct_key).trim().toUpperCase() : null,
      String(b.explanation || '').trim(),
      JSON.stringify(b.misconceptions || {})
    );

  const row = db
    .prepare('SELECT * FROM questions WHERE id = ?')
    .get(Number(result.lastInsertRowid));
  return res.json({ question: parseQuestionRow(row, true) });
});

app.put('/api/teacher/questions/:id', requireTeacher, (req, res) => {
  const qId = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM questions WHERE id = ?').get(qId);
  if (!existing) {
    return res.status(404).json({ error: 'Butir soal tidak ditemukan.' });
  }

  const b = req.body || {};
  const prompt = String(b.prompt ?? existing.prompt).trim();
  if (!prompt) {
    return res.status(400).json({ error: 'Teks pertanyaan tidak boleh kosong.' });
  }

  const options = Array.isArray(b.options)
    ? b.options
    : JSON.parse(existing.options_json);

  db.prepare(
    `UPDATE questions
     SET order_index = ?, tp_code = ?, iktp_code = ?, cognitive_level = ?,
         question_type = ?, prompt = ?, table_json = ?, images_json = ?,
         options_json = ?, correct_key = ?, explanation = ?, misconceptions_json = ?
     WHERE id = ?`
  ).run(
    Number(b.order_index ?? existing.order_index),
    String(b.tp_code ?? existing.tp_code).trim(),
    String(b.iktp_code ?? existing.iktp_code).trim(),
    String(b.cognitive_level ?? existing.cognitive_level).trim(),
    String(b.question_type ?? existing.question_type).trim(),
    prompt,
    b.table_data !== undefined
      ? b.table_data
        ? JSON.stringify(b.table_data)
        : null
      : existing.table_json,
    b.images !== undefined
      ? Array.isArray(b.images) && b.images.length > 0
        ? JSON.stringify(b.images)
        : null
      : existing.images_json,
    JSON.stringify(options),
    b.correct_key !== undefined
      ? b.correct_key
        ? String(b.correct_key).trim().toUpperCase()
        : null
      : existing.correct_key,
    String(b.explanation ?? existing.explanation ?? '').trim(),
    JSON.stringify(
      b.misconceptions !== undefined
        ? b.misconceptions || {}
        : existing.misconceptions_json
          ? JSON.parse(existing.misconceptions_json)
          : {}
    ),
    qId
  );

  const updated = db.prepare('SELECT * FROM questions WHERE id = ?').get(qId);
  return res.json({ question: parseQuestionRow(updated, true) });
});

app.delete('/api/teacher/questions/:id', requireTeacher, (req, res) => {
  const qId = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM questions WHERE id = ?').get(qId);
  if (!existing) {
    return res.status(404).json({ error: 'Butir soal tidak ditemukan.' });
  }

  db.prepare('DELETE FROM questions WHERE id = ?').run(qId);

  const remaining = db
    .prepare('SELECT id FROM questions WHERE assessment_id = ? ORDER BY order_index ASC, id ASC')
    .all(existing.assessment_id);
  const reindex = db.prepare('UPDATE questions SET order_index = ? WHERE id = ?');
  remaining.forEach((row, idx) => {
    reindex.run(idx + 1, row.id);
  });

  return res.json({ ok: true });
});

app.post('/api/teacher/assessments/:id/regrade', requireTeacher, (req, res) => {
  const assessmentId = Number(req.params.id);
  const assessment = db.prepare('SELECT * FROM assessments WHERE id = ?').get(assessmentId);
  if (!assessment) {
    return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
  }

  const questions = db
    .prepare('SELECT * FROM questions WHERE assessment_id = ? ORDER BY order_index ASC, id ASC')
    .all(assessmentId)
    .map((q) => parseQuestionRow(q, true));

  const subs = db
    .prepare('SELECT * FROM submissions WHERE assessment_id = ?')
    .all(assessmentId);

  const settings = getAllSettings();
  const updateStmt = db.prepare(
    `UPDATE submissions
     SET score = ?, max_score = ?, percentage = ?, category = ?, result_json = ?
     WHERE id = ?`
  );

  for (const sub of subs) {
    const answers = JSON.parse(sub.answers_json);
    const evaluated = evaluateSubmission(assessment, questions, answers, settings);
    updateStmt.run(
      evaluated.score,
      evaluated.maxScore,
      evaluated.percentage,
      evaluated.category,
      JSON.stringify(evaluated),
      sub.id
    );
  }

  return res.json({ ok: true, regradedCount: subs.length });
});

app.post('/api/teacher/upload-image', requireTeacher, (req, res) => {
  const { dataUrl, width, height, alt, caption } = req.body || {};
  const match = String(dataUrl || '').match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/);
  if (!match) {
    return res.status(400).json({ error: 'Format gambar harus berupa PNG, JPG, atau WEBP.' });
  }
  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 5 * 1024 * 1024) {
    return res.status(400).json({ error: 'Ukuran berkas gambar maksimal 5 MB.' });
  }

  const fname = `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, fname), buffer);

  return res.json({
    image: {
      src: `/uploads/${fname}`,
      width: Math.max(100, Number(width || 400)),
      height: Math.max(60, Number(height || 240)),
      alt: String(alt || 'Gambar skema rangkaian soal Fisika').trim(),
      caption: String(caption || '').trim(),
    },
  });
});

app.get('/api/teacher/submissions', requireTeacher, (req, res) => {
  const { assessmentId, className, search } = req.query;
  let sql = `
    SELECT s.id, s.assessment_id, s.student_name, s.student_nis, s.student_class,
           s.score, s.max_score, s.percentage, s.category, s.duration_seconds,
           s.submitted_at, a.title AS assessment_title, a.assessment_type
    FROM submissions s
    JOIN assessments a ON a.id = s.assessment_id
    WHERE 1 = 1
  `;
  const params = [];

  if (assessmentId && assessmentId !== 'all') {
    sql += ' AND s.assessment_id = ?';
    params.push(Number(assessmentId));
  }
  if (className && className !== 'all') {
    sql += ' AND LOWER(s.student_class) = LOWER(?)';
    params.push(String(className).trim());
  }
  if (search && String(search).trim()) {
    const q = `%${String(search).trim().toLowerCase()}%`;
    sql += ' AND (LOWER(s.student_name) LIKE ? OR LOWER(s.student_nis) LIKE ?)';
    params.push(q, q);
  }

  sql += ' ORDER BY s.submitted_at DESC';
  const rows = db.prepare(sql).all(...params);

  return res.json({
    submissions: rows.map((r) => ({
      id: r.id,
      assessmentId: r.assessment_id,
      assessmentTitle: r.assessment_title,
      assessmentType: r.assessment_type,
      studentName: r.student_name,
      studentNis: r.student_nis,
      studentClass: r.student_class,
      score: r.score,
      maxScore: r.max_score,
      percentage: r.percentage,
      category: r.category,
      durationSeconds: r.duration_seconds,
      submittedAt: r.submitted_at,
    })),
  });
});

app.get('/api/teacher/submissions/:id', requireTeacher, (req, res) => {
  const id = Number(req.params.id);
  const row = db
    .prepare(
      `SELECT s.*, a.title AS assessment_title, a.assessment_type
       FROM submissions s
       JOIN assessments a ON a.id = s.assessment_id
       WHERE s.id = ?`
    )
    .get(id);
  if (!row) {
    return res.status(404).json({ error: 'Data pengerjaan siswa tidak ditemukan.' });
  }

  return res.json({
    submission: {
      id: row.id,
      assessmentId: row.assessment_id,
      assessmentTitle: row.assessment_title,
      assessmentType: row.assessment_type,
      studentName: row.student_name,
      studentNis: row.student_nis,
      studentClass: row.student_class,
      score: row.score,
      maxScore: row.max_score,
      percentage: row.percentage,
      category: row.category,
      durationSeconds: row.duration_seconds,
      submittedAt: row.submitted_at,
      answers: JSON.parse(row.answers_json),
      result: JSON.parse(row.result_json),
    },
  });
});

app.delete('/api/teacher/submissions/:id', requireTeacher, (req, res) => {
  const id = Number(req.params.id);
  db.prepare('DELETE FROM submissions WHERE id = ?').run(id);
  return res.json({ ok: true });
});

app.put('/api/teacher/settings', requireTeacher, (req, res) => {
  const b = req.body || {};
  if (typeof b.appName === 'string' && b.appName.trim()) {
    saveSetting('appName', b.appName.trim());
  }
  if (typeof b.schoolName === 'string') {
    saveSetting('schoolName', b.schoolName.trim());
  }
  if (typeof b.subjectLabel === 'string' && b.subjectLabel.trim()) {
    saveSetting('subjectLabel', b.subjectLabel.trim());
  }
  if (Array.isArray(b.classes)) {
    const cleaned = b.classes
      .map((c) => String(c || '').trim())
      .filter(Boolean);
    if (cleaned.length > 0) {
      saveSetting('classes', Array.from(new Set(cleaned)));
    }
  }
  if (b.readyThreshold !== undefined) {
    saveSetting('readyThreshold', Number(b.readyThreshold));
  }
  if (b.partialThreshold !== undefined) {
    saveSetting('partialThreshold', Number(b.partialThreshold));
  }
  if (b.kktpThresholds && typeof b.kktpThresholds === 'object') {
    saveSetting('kktpThresholds', {
      layak: Number(b.kktpThresholds.layak ?? 26),
      cakap: Number(b.kktpThresholds.cakap ?? 51),
      mahir: Number(b.kktpThresholds.mahir ?? 76),
    });
  }

  return res.json({ settings: getAllSettings() });
});

app.put('/api/teacher/account', requireTeacher, (req, res) => {
  const { displayName, username, currentPassword, newPassword } = req.body || {};
  const teacherRow = db
    .prepare('SELECT * FROM teachers WHERE id = ?')
    .get(req.teacher.id);

  const nextName = String(displayName || teacherRow.display_name).trim();
  const nextUsername = String(username || teacherRow.username).trim();

  if (!nextName || !nextUsername) {
    return res.status(400).json({ error: 'Nama tampilan dan username tidak boleh kosong.' });
  }

  const clash = db
    .prepare('SELECT id FROM teachers WHERE LOWER(username) = LOWER(?) AND id != ?')
    .get(nextUsername, teacherRow.id);
  if (clash) {
    return res.status(400).json({ error: 'Username tersebut sudah dipakai.' });
  }

  let nextHash = teacherRow.password_hash;
  if (newPassword) {
    if (!currentPassword || !verifyPassword(String(currentPassword), teacherRow.password_hash)) {
      return res.status(400).json({ error: 'Kata sandi saat ini tidak sesuai.' });
    }
    if (String(newPassword).length < 6) {
      return res.status(400).json({ error: 'Kata sandi baru minimal 6 karakter.' });
    }
    nextHash = hashPassword(String(newPassword));
  }

  db.prepare(
    'UPDATE teachers SET username = ?, display_name = ?, password_hash = ? WHERE id = ?'
  ).run(nextUsername, nextName, nextHash, teacherRow.id);

  return res.json({
    user: {
      role: 'teacher',
      id: teacherRow.id,
      username: nextUsername,
      displayName: nextName,
    },
  });
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    return res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, '0.0.0.0', () => {
  console.log(`FisikaCBT API berjalan di http://127.0.0.1:${PORT}`);
});

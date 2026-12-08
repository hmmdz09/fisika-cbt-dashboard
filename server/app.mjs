import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ensureDbReady,
  queryAll,
  queryOne,
  execute,
  insertRow,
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
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const LEGACY_UPLOADS_DIR = path.join(__dirname, 'uploads');

const app = express();
app.use(express.json({ limit: '8mb' }));

if (fs.existsSync(path.join(PUBLIC_DIR, 'diagrams'))) {
  app.use('/diagrams', express.static(path.join(PUBLIC_DIR, 'diagrams')));
}

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

app.use(
  asyncHandler(async (req, _res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      await ensureDbReady();
    }
    next();
  })
);

app.get(
  '/uploads/:filename',
  asyncHandler(async (req, res) => {
    const filename = path.basename(String(req.params.filename || ''));
    const row = await queryOne(
      'SELECT mime_type, data FROM uploaded_images WHERE filename = $1',
      [filename]
    );
    if (row && row.data) {
      res.setHeader('Content-Type', row.mime_type);
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.send(Buffer.from(row.data));
    }

    const legacyPath = path.join(LEGACY_UPLOADS_DIR, filename);
    if (fs.existsSync(legacyPath)) {
      return res.sendFile(legacyPath);
    }

    return res.status(404).json({ error: 'Berkas gambar tidak ditemukan.' });
  })
);

function extractBearer(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return null;
}

async function getActiveSession(req) {
  const token = extractBearer(req);
  if (!token) return null;
  const row = await queryOne('SELECT * FROM sessions WHERE token = $1', [token]);
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    await execute('DELETE FROM sessions WHERE token = $1', [token]);
    return null;
  }
  return {
    token: row.token,
    role: row.role,
    userId: row.user_id !== null ? Number(row.user_id) : null,
    payload: row.payload_json ? JSON.parse(row.payload_json) : {},
  };
}

function requireTeacher(req, res, next) {
  Promise.resolve()
    .then(async () => {
      const session = await getActiveSession(req);
      if (!session || session.role !== 'teacher') {
        return res.status(401).json({
          error: 'Sesi guru tidak valid. Silakan masuk kembali.',
        });
      }
      const teacher = await queryOne(
        'SELECT id, username, display_name FROM teachers WHERE id = $1',
        [session.userId]
      );
      if (!teacher) {
        return res.status(401).json({ error: 'Akun guru tidak ditemukan.' });
      }
      req.teacher = {
        id: Number(teacher.id),
        username: teacher.username,
        display_name: teacher.display_name,
      };
      req.session = session;
      return next();
    })
    .catch(next);
}

function requireStudent(req, res, next) {
  Promise.resolve()
    .then(async () => {
      const session = await getActiveSession(req);
      if (!session || session.role !== 'student') {
        return res.status(401).json({
          error: 'Sesi siswa berakhir. Silakan masuk kembali.',
        });
      }
      req.student = session.payload;
      req.session = session;
      return next();
    })
    .catch(next);
}

async function getStudentSubmissions(nis, className) {
  const rows = await queryAll(
    `SELECT s.id, s.assessment_id, s.student_name, s.student_nis, s.student_class,
            s.score, s.max_score, s.percentage, s.category, s.duration_seconds,
            s.result_json, s.submitted_at,
            a.title AS assessment_title, a.assessment_type, a.show_explanation
     FROM submissions s
     JOIN assessments a ON a.id = s.assessment_id
     WHERE LOWER(s.student_nis) = LOWER($1) AND LOWER(s.student_class) = LOWER($2)
     ORDER BY s.submitted_at DESC`,
    [nis.trim(), className.trim()]
  );

  return rows.map((r) => {
    const parsedResult = JSON.parse(r.result_json);
    const showExp = Boolean(Number(r.show_explanation));
    if (!showExp) {
      parsedResult.itemReviews = (parsedResult.itemReviews || []).map((item) => ({
        ...item,
        correctKey: undefined,
        correctText: undefined,
        explanation: undefined,
      }));
    }
    return {
      id: Number(r.id),
      assessmentId: Number(r.assessment_id),
      assessmentTitle: r.assessment_title,
      assessmentType: r.assessment_type,
      studentName: r.student_name,
      studentNis: r.student_nis,
      studentClass: r.student_class,
      score: Number(r.score),
      maxScore: Number(r.max_score),
      percentage: Number(r.percentage),
      category: r.category,
      durationSeconds: Number(r.duration_seconds),
      showExplanation: showExp,
      submittedAt: r.submitted_at,
      result: parsedResult,
    };
  });
}

app.get(
  '/api/public/bootstrap',
  asyncHandler(async (_req, res) => {
    const settings = await getAllSettings();
    const rows = await queryAll(
      `SELECT a.id, a.slug, a.title, a.subtitle, a.assessment_type,
              a.duration_minutes, a.is_active, a.show_explanation, a.instructions,
              (SELECT COUNT(*) FROM questions q WHERE q.assessment_id = a.id) AS question_count
       FROM assessments a
       ORDER BY a.id ASC`
    );

    const assessments = rows.map((row) => ({
      id: Number(row.id),
      slug: row.slug,
      title: row.title,
      subtitle: row.subtitle,
      assessmentType: row.assessment_type,
      durationMinutes: Number(row.duration_minutes),
      isActive: Boolean(Number(row.is_active)),
      showExplanation: Boolean(Number(row.show_explanation)),
      instructions: row.instructions,
      questionCount: Number(row.question_count),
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
  })
);

app.post(
  '/api/auth/teacher/login',
  asyncHandler(async (req, res) => {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ error: 'Username dan kata sandi wajib diisi.' });
    }
    const teacher = await queryOne(
      'SELECT * FROM teachers WHERE LOWER(username) = LOWER($1)',
      [String(username).trim()]
    );

    if (!teacher || !verifyPassword(String(password), teacher.password_hash)) {
      return res.status(401).json({ error: 'Username atau kata sandi guru tidak tepat.' });
    }

    const token = createSessionToken();
    const now = new Date();
    const expires = new Date(now.getTime() + 7 * 24 * 3600 * 1000);
    await execute(
      `INSERT INTO sessions (token, role, user_id, payload_json, created_at, expires_at)
       VALUES ($1, 'teacher', $2, $3, $4, $5)`,
      [
        token,
        Number(teacher.id),
        JSON.stringify({ username: teacher.username }),
        now.toISOString(),
        expires.toISOString(),
      ]
    );

    return res.json({
      token,
      user: {
        role: 'teacher',
        id: Number(teacher.id),
        username: teacher.username,
        displayName: teacher.display_name,
      },
    });
  })
);

app.post(
  '/api/auth/student/login',
  asyncHandler(async (req, res) => {
    const { name, nis, className, tokenCode } = req.body || {};
    const cleanName = String(name || '').trim();
    const cleanNis = String(nis || '').trim();
    const cleanClass = String(className || '').trim();
    const cleanToken = String(tokenCode || '').trim().toUpperCase();

    if (cleanName.length < 2) {
      return res
        .status(400)
        .json({ error: 'Masukkan nama lengkap siswa (minimal 2 karakter).' });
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
      const matched = await queryOne(
        'SELECT id, title, is_active FROM assessments WHERE UPPER(token_code) = $1',
        [cleanToken]
      );
      if (!matched) {
        return res.status(400).json({
          error: `Kode token "${cleanToken}" tidak ditemukan. Periksa kembali token dari gurumu.`,
        });
      }
      if (!Number(matched.is_active)) {
        return res.status(403).json({
          error: `Paket "${matched.title}" sedang ditutup oleh guru.`,
        });
      }
      matchedAssessmentId = Number(matched.id);
      unlockedIds = [matchedAssessmentId];
    } else {
      const prevSubs = await getStudentSubmissions(cleanNis, cleanClass);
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

    await execute(
      `INSERT INTO sessions (token, role, user_id, payload_json, created_at, expires_at)
       VALUES ($1, 'student', NULL, $2, $3, $4)`,
      [sessionToken, JSON.stringify(payload), now.toISOString(), expires.toISOString()]
    );

    const submissions = await getStudentSubmissions(cleanNis, cleanClass);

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
      submissions,
    });
  })
);

app.get(
  '/api/auth/me',
  asyncHandler(async (req, res) => {
    const session = await getActiveSession(req);
    if (!session) {
      return res.status(401).json({ error: 'Belum masuk.' });
    }
    if (session.role === 'teacher') {
      const teacher = await queryOne(
        'SELECT id, username, display_name FROM teachers WHERE id = $1',
        [session.userId]
      );
      if (!teacher) {
        return res.status(401).json({ error: 'Akun guru tidak ditemukan.' });
      }
      return res.json({
        user: {
          role: 'teacher',
          id: Number(teacher.id),
          username: teacher.username,
          displayName: teacher.display_name,
        },
      });
    }

    const st = session.payload;
    const submissions = await getStudentSubmissions(st.nis, st.className);
    return res.json({
      user: {
        role: 'student',
        name: st.name,
        nis: st.nis,
        className: st.className,
        unlockedIds: st.unlockedIds || [],
      },
      submissions,
    });
  })
);

app.post(
  '/api/auth/logout',
  asyncHandler(async (req, res) => {
    const token = extractBearer(req);
    if (token) {
      await execute('DELETE FROM sessions WHERE token = $1', [token]);
    }
    res.json({ ok: true });
  })
);

app.post(
  '/api/student/unlock',
  requireStudent,
  asyncHandler(async (req, res) => {
    const cleanToken = String(req.body?.tokenCode || '').trim().toUpperCase();
    if (!cleanToken) {
      return res.status(400).json({ error: 'Masukkan kode token ujian.' });
    }
    const matched = await queryOne(
      'SELECT id, title, is_active FROM assessments WHERE UPPER(token_code) = $1',
      [cleanToken]
    );

    if (!matched) {
      return res.status(400).json({
        error: `Kode token "${cleanToken}" tidak cocok dengan paket ujian mana pun.`,
      });
    }
    if (!Number(matched.is_active)) {
      return res.status(403).json({
        error: `Paket "${matched.title}" saat ini sedang dinonaktifkan oleh guru.`,
      });
    }

    const matchedId = Number(matched.id);
    const currentUnlocked = new Set((req.student.unlockedIds || []).map(Number));
    currentUnlocked.add(matchedId);
    const updatedPayload = {
      ...req.student,
      unlockedIds: Array.from(currentUnlocked),
    };

    await execute('UPDATE sessions SET payload_json = $1 WHERE token = $2', [
      JSON.stringify(updatedPayload),
      req.session.token,
    ]);

    return res.json({
      assessmentId: matchedId,
      unlockedIds: updatedPayload.unlockedIds,
    });
  })
);

app.get(
  '/api/student/assessments/:id/start',
  requireStudent,
  asyncHandler(async (req, res) => {
    const assessmentId = Number(req.params.id);
    const unlockedIds = (req.student.unlockedIds || []).map(Number);
    if (!unlockedIds.includes(assessmentId)) {
      return res.status(403).json({
        error: 'Masukkan token ujian paket ini terlebih dahulu untuk membuka soal.',
      });
    }

    const assessment = await queryOne('SELECT * FROM assessments WHERE id = $1', [
      assessmentId,
    ]);
    if (!assessment || !Number(assessment.is_active)) {
      return res
        .status(404)
        .json({ error: 'Paket asesmen tidak ditemukan atau tidak aktif.' });
    }

    const existing = await queryOne(
      `SELECT id FROM submissions
       WHERE assessment_id = $1 AND LOWER(student_nis) = LOWER($2) AND LOWER(student_class) = LOWER($3)`,
      [assessmentId, req.student.nis, req.student.className]
    );

    if (existing) {
      return res.status(409).json({
        error: 'Kamu sudah mengumpulkan asesmen ini. Lihat hasilmu pada daftar riwayat nilai.',
        submissionId: Number(existing.id),
      });
    }

    const questionRows = await queryAll(
      'SELECT * FROM questions WHERE assessment_id = $1 ORDER BY order_index ASC, id ASC',
      [assessmentId]
    );
    const questions = questionRows.map((q) => parseQuestionRow(q, false));

    return res.json({
      assessment: {
        id: Number(assessment.id),
        slug: assessment.slug,
        title: assessment.title,
        subtitle: assessment.subtitle,
        assessmentType: assessment.assessment_type,
        durationMinutes: Number(assessment.duration_minutes),
        instructions: assessment.instructions,
      },
      questions,
    });
  })
);

app.post(
  '/api/student/assessments/:id/submit',
  requireStudent,
  asyncHandler(async (req, res) => {
    const assessmentId = Number(req.params.id);
    const unlockedIds = (req.student.unlockedIds || []).map(Number);
    if (!unlockedIds.includes(assessmentId)) {
      return res.status(403).json({ error: 'Akses token ujian belum terverifikasi.' });
    }

    const assessment = await queryOne('SELECT * FROM assessments WHERE id = $1', [
      assessmentId,
    ]);
    if (!assessment) {
      return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
    }

    const existing = await queryOne(
      `SELECT id FROM submissions
       WHERE assessment_id = $1 AND LOWER(student_nis) = LOWER($2) AND LOWER(student_class) = LOWER($3)`,
      [assessmentId, req.student.nis, req.student.className]
    );

    if (existing) {
      return res.status(409).json({
        error: 'Jawaban untuk asesmen ini sudah pernah dikumpulkan.',
        submissionId: Number(existing.id),
      });
    }

    const questionRows = await queryAll(
      'SELECT * FROM questions WHERE assessment_id = $1 ORDER BY order_index ASC, id ASC',
      [assessmentId]
    );
    const questions = questionRows.map((q) => parseQuestionRow(q, true));

    const answers = req.body?.answers || {};
    const durationSeconds = Math.max(0, Number(req.body?.durationSeconds || 0));
    const settings = await getAllSettings();
    const evaluated = evaluateSubmission(assessment, questions, answers, settings);
    const submittedAt = new Date().toISOString();

    const submissionId = await insertRow(
      `INSERT INTO submissions (
        assessment_id, student_name, student_nis, student_class,
        answers_json, score, max_score, percentage, category,
        duration_seconds, result_json, submitted_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
      [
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
        submittedAt,
      ]
    );

    const showExp = Boolean(Number(assessment.show_explanation));
    const responseResult = JSON.parse(JSON.stringify(evaluated));
    if (!showExp) {
      responseResult.itemReviews = (responseResult.itemReviews || []).map((item) => ({
        ...item,
        correctKey: undefined,
        correctText: undefined,
        explanation: undefined,
      }));
    }

    return res.json({
      submission: {
        id: submissionId,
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
        showExplanation: showExp,
        submittedAt,
        result: responseResult,
      },
    });
  })
);

app.get(
  '/api/teacher/overview',
  requireTeacher,
  asyncHandler(async (_req, res) => {
    const assessmentRows = await queryAll(
      `SELECT a.*,
              (SELECT COUNT(*) FROM questions q WHERE q.assessment_id = a.id) AS question_count,
              (SELECT COUNT(*) FROM submissions s WHERE s.assessment_id = a.id) AS submission_count
       FROM assessments a
       ORDER BY a.id ASC`
    );

    const assessments = assessmentRows.map((a) => ({
      id: Number(a.id),
      slug: a.slug,
      title: a.title,
      subtitle: a.subtitle,
      assessmentType: a.assessment_type,
      durationMinutes: Number(a.duration_minutes),
      tokenCode: a.token_code,
      isActive: Boolean(Number(a.is_active)),
      showExplanation: Boolean(Number(a.show_explanation)),
      instructions: a.instructions,
      questionCount: Number(a.question_count),
      submissionCount: Number(a.submission_count),
      updatedAt: a.updated_at,
    }));

    const assessmentsById = Object.fromEntries(
      assessments.map((a) => [
        a.id,
        {
          ...a,
          assessment_type: a.assessmentType,
        },
      ])
    );

    const subRows = await queryAll(
      `SELECT s.*, a.title AS assessment_title, a.assessment_type
       FROM submissions s
       JOIN assessments a ON a.id = s.assessment_id
       ORDER BY s.submitted_at DESC`
    );

    const rawSubs = subRows.map((s) => ({
      ...s,
      id: Number(s.id),
      assessment_id: Number(s.assessment_id),
      score: Number(s.score),
      max_score: Number(s.max_score),
      percentage: Number(s.percentage),
      duration_seconds: Number(s.duration_seconds),
      result_json: JSON.parse(s.result_json),
    }));

    const uniqueStudents = new Set(
      rawSubs.map((s) => `${s.student_nis.toLowerCase()}::${s.student_class.toLowerCase()}`)
    );

    const kogSubs = rawSubs.filter(
      (s) =>
        s.assessment_type === 'diagnostik' || s.assessment_type === 'diagnostik_kognitif'
    );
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
      nonCognitiveSummary: s.result_json?.nonCognitive
        ? {
            score: s.result_json.nonCognitive.score,
            maxScore: s.result_json.nonCognitive.maxScore,
            category: s.result_json.nonCognitive.category,
          }
        : null,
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
  })
);

app.put(
  '/api/teacher/assessments/:id',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const current = await queryOne('SELECT * FROM assessments WHERE id = $1', [id]);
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
      req.body?.isActive !== undefined
        ? req.body.isActive
          ? 1
          : 0
        : Number(current.is_active);
    const showExplanation =
      req.body?.showExplanation !== undefined
        ? req.body.showExplanation
          ? 1
          : 0
        : Number(current.show_explanation);
    const instructions = String(req.body?.instructions ?? current.instructions).trim();

    if (!tokenCode || tokenCode.length < 3) {
      return res.status(400).json({ error: 'Kode token minimal terdiri atas 3 karakter.' });
    }

    const duplicateToken = await queryOne(
      'SELECT id, title FROM assessments WHERE UPPER(token_code) = $1 AND id != $2',
      [tokenCode, id]
    );
    if (duplicateToken) {
      return res.status(400).json({
        error: `Token "${tokenCode}" sudah dipakai oleh "${duplicateToken.title}". Gunakan kode berbeda agar tidak bentrok.`,
      });
    }

    const now = new Date().toISOString();
    await execute(
      `UPDATE assessments
       SET title = $1, subtitle = $2, duration_minutes = $3, token_code = $4,
           is_active = $5, show_explanation = $6, instructions = $7, updated_at = $8
       WHERE id = $9`,
      [
        title,
        subtitle,
        durationMinutes,
        tokenCode,
        isActive,
        showExplanation,
        instructions,
        now,
        id,
      ]
    );

    return res.json({ ok: true, updatedAt: now });
  })
);

app.get(
  '/api/teacher/assessments/:id/questions',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const assessment = await queryOne('SELECT * FROM assessments WHERE id = $1', [id]);
    if (!assessment) {
      return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
    }
    const rows = await queryAll(
      'SELECT * FROM questions WHERE assessment_id = $1 ORDER BY order_index ASC, id ASC',
      [id]
    );
    const questions = rows.map((q) => parseQuestionRow(q, true));

    return res.json({
      assessment: {
        id: Number(assessment.id),
        title: assessment.title,
        assessmentType: assessment.assessment_type,
        durationMinutes: Number(assessment.duration_minutes),
        tokenCode: assessment.token_code,
      },
      questions,
    });
  })
);

app.post(
  '/api/teacher/assessments/:id/questions',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const assessmentId = Number(req.params.id);
    const assessment = await queryOne('SELECT * FROM assessments WHERE id = $1', [
      assessmentId,
    ]);
    if (!assessment) {
      return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
    }

    const maxRow = await queryOne(
      'SELECT COALESCE(MAX(order_index), 0) AS max_idx FROM questions WHERE assessment_id = $1',
      [assessmentId]
    );

    const b = req.body || {};
    const prompt = String(b.prompt || '').trim();
    if (!prompt) {
      return res.status(400).json({ error: 'Teks pertanyaan wajib diisi.' });
    }
    const options = Array.isArray(b.options) ? b.options : [];
    if (options.length < 2) {
      return res.status(400).json({ error: 'Minimal terdapat 2 pilihan jawaban.' });
    }

    const nextIndex = Number(maxRow?.max_idx || 0) + 1;
    const newId = await insertRow(
      `INSERT INTO questions (
        assessment_id, order_index, tp_code, iktp_code, cognitive_level,
        question_type, prompt, table_json, images_json, options_json,
        correct_key, explanation, misconceptions_json
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
      [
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
        JSON.stringify(b.misconceptions || {}),
      ]
    );

    const row = await queryOne('SELECT * FROM questions WHERE id = $1', [newId]);
    return res.json({ question: parseQuestionRow(row, true) });
  })
);

app.put(
  '/api/teacher/questions/:id',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const qId = Number(req.params.id);
    const existing = await queryOne('SELECT * FROM questions WHERE id = $1', [qId]);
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

    await execute(
      `UPDATE questions
       SET order_index = $1, tp_code = $2, iktp_code = $3, cognitive_level = $4,
           question_type = $5, prompt = $6, table_json = $7, images_json = $8,
           options_json = $9, correct_key = $10, explanation = $11, misconceptions_json = $12
       WHERE id = $13`,
      [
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
        qId,
      ]
    );

    const updated = await queryOne('SELECT * FROM questions WHERE id = $1', [qId]);
    return res.json({ question: parseQuestionRow(updated, true) });
  })
);

app.delete(
  '/api/teacher/questions/:id',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const qId = Number(req.params.id);
    const existing = await queryOne('SELECT * FROM questions WHERE id = $1', [qId]);
    if (!existing) {
      return res.status(404).json({ error: 'Butir soal tidak ditemukan.' });
    }

    await execute('DELETE FROM questions WHERE id = $1', [qId]);

    const remaining = await queryAll(
      'SELECT id FROM questions WHERE assessment_id = $1 ORDER BY order_index ASC, id ASC',
      [Number(existing.assessment_id)]
    );
    for (let idx = 0; idx < remaining.length; idx += 1) {
      await execute('UPDATE questions SET order_index = $1 WHERE id = $2', [
        idx + 1,
        Number(remaining[idx].id),
      ]);
    }

    return res.json({ ok: true });
  })
);

app.post(
  '/api/teacher/assessments/:id/regrade',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const assessmentId = Number(req.params.id);
    const assessment = await queryOne('SELECT * FROM assessments WHERE id = $1', [
      assessmentId,
    ]);
    if (!assessment) {
      return res.status(404).json({ error: 'Paket asesmen tidak ditemukan.' });
    }

    const questionRows = await queryAll(
      'SELECT * FROM questions WHERE assessment_id = $1 ORDER BY order_index ASC, id ASC',
      [assessmentId]
    );
    const questions = questionRows.map((q) => parseQuestionRow(q, true));

    const subs = await queryAll('SELECT * FROM submissions WHERE assessment_id = $1', [
      assessmentId,
    ]);

    const settings = await getAllSettings();
    for (const sub of subs) {
      const answers = JSON.parse(sub.answers_json);
      const evaluated = evaluateSubmission(assessment, questions, answers, settings);
      await execute(
        `UPDATE submissions
         SET score = $1, max_score = $2, percentage = $3, category = $4, result_json = $5
         WHERE id = $6`,
        [
          evaluated.score,
          evaluated.maxScore,
          evaluated.percentage,
          evaluated.category,
          JSON.stringify(evaluated),
          Number(sub.id),
        ]
      );
    }

    return res.json({ ok: true, regradedCount: subs.length });
  })
);

app.post(
  '/api/teacher/upload-image',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const { dataUrl, width, height, alt, caption } = req.body || {};
    const match = String(dataUrl || '').match(
      /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/
    );
    if (!match) {
      return res
        .status(400)
        .json({ error: 'Format gambar harus berupa PNG, JPG, atau WEBP.' });
    }
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const mimeType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 4 * 1024 * 1024) {
      return res
        .status(400)
        .json({ error: 'Ukuran berkas gambar maksimal 4 MB untuk serverless.' });
    }

    const fname = `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
    await execute(
      `INSERT INTO uploaded_images (filename, mime_type, data, created_at)
       VALUES ($1, $2, $3, $4)`,
      [fname, mimeType, buffer, new Date().toISOString()]
    );

    return res.json({
      image: {
        src: `/uploads/${fname}`,
        width: Math.max(100, Number(width || 400)),
        height: Math.max(60, Number(height || 240)),
        alt: String(alt || 'Gambar skema rangkaian soal Fisika').trim(),
        caption: String(caption || '').trim(),
      },
    });
  })
);

app.get(
  '/api/teacher/submissions',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const { assessmentId, className, search } = req.query;
    let sql = `
      SELECT s.id, s.assessment_id, s.student_name, s.student_nis, s.student_class,
             s.score, s.max_score, s.percentage, s.category, s.duration_seconds,
             s.result_json, s.submitted_at, a.title AS assessment_title, a.assessment_type
      FROM submissions s
      JOIN assessments a ON a.id = s.assessment_id
      WHERE 1 = 1
    `;
    const params = [];

    if (assessmentId && assessmentId !== 'all') {
      params.push(Number(assessmentId));
      sql += ` AND s.assessment_id = $${params.length}`;
    }
    if (className && className !== 'all') {
      params.push(String(className).trim());
      sql += ` AND LOWER(s.student_class) = LOWER($${params.length})`;
    }
    if (search && String(search).trim()) {
      params.push(`%${String(search).trim().toLowerCase()}%`);
      const p = `$${params.length}`;
      sql += ` AND (LOWER(s.student_name) LIKE ${p} OR LOWER(s.student_nis) LIKE ${p})`;
    }

    sql += ' ORDER BY s.submitted_at DESC';
    const rows = await queryAll(sql, params);

    return res.json({
      submissions: rows.map((r) => {
        let nonCognitiveSummary = null;
        try {
          const parsed = JSON.parse(r.result_json);
          if (parsed?.nonCognitive) {
            nonCognitiveSummary = {
              score: parsed.nonCognitive.score,
              maxScore: parsed.nonCognitive.maxScore,
              category: parsed.nonCognitive.category,
            };
          }
        } catch {
          nonCognitiveSummary = null;
        }
        return {
          id: Number(r.id),
          assessmentId: Number(r.assessment_id),
          assessmentTitle: r.assessment_title,
          assessmentType: r.assessment_type,
          studentName: r.student_name,
          studentNis: r.student_nis,
          studentClass: r.student_class,
          score: Number(r.score),
          maxScore: Number(r.max_score),
          percentage: Number(r.percentage),
          category: r.category,
          nonCognitiveSummary,
          durationSeconds: Number(r.duration_seconds),
          submittedAt: r.submitted_at,
        };
      }),
    });
  })
);

app.get(
  '/api/teacher/submissions/:id',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const row = await queryOne(
      `SELECT s.*, a.title AS assessment_title, a.assessment_type
       FROM submissions s
       JOIN assessments a ON a.id = s.assessment_id
       WHERE s.id = $1`,
      [id]
    );
    if (!row) {
      return res.status(404).json({ error: 'Data pengerjaan siswa tidak ditemukan.' });
    }

    return res.json({
      submission: {
        id: Number(row.id),
        assessmentId: Number(row.assessment_id),
        assessmentTitle: row.assessment_title,
        assessmentType: row.assessment_type,
        studentName: row.student_name,
        studentNis: row.student_nis,
        studentClass: row.student_class,
        score: Number(row.score),
        maxScore: Number(row.max_score),
        percentage: Number(row.percentage),
        category: row.category,
        durationSeconds: Number(row.duration_seconds),
        submittedAt: row.submitted_at,
        answers: JSON.parse(row.answers_json),
        result: JSON.parse(row.result_json),
      },
    });
  })
);

app.delete(
  '/api/teacher/submissions/:id',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    await execute('DELETE FROM submissions WHERE id = $1', [id]);
    return res.json({ ok: true });
  })
);

app.put(
  '/api/teacher/settings',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    if (typeof b.appName === 'string' && b.appName.trim()) {
      await saveSetting('appName', b.appName.trim());
    }
    if (typeof b.schoolName === 'string') {
      await saveSetting('schoolName', b.schoolName.trim());
    }
    if (typeof b.subjectLabel === 'string' && b.subjectLabel.trim()) {
      await saveSetting('subjectLabel', b.subjectLabel.trim());
    }
    if (Array.isArray(b.classes)) {
      const cleaned = b.classes.map((c) => String(c || '').trim()).filter(Boolean);
      if (cleaned.length > 0) {
        await saveSetting('classes', Array.from(new Set(cleaned)));
      }
    }
    if (b.readyThreshold !== undefined) {
      await saveSetting('readyThreshold', Number(b.readyThreshold));
    }
    if (b.partialThreshold !== undefined) {
      await saveSetting('partialThreshold', Number(b.partialThreshold));
    }
    if (b.kktpThresholds && typeof b.kktpThresholds === 'object') {
      await saveSetting('kktpThresholds', {
        layak: Number(b.kktpThresholds.layak ?? 26),
        cakap: Number(b.kktpThresholds.cakap ?? 51),
        mahir: Number(b.kktpThresholds.mahir ?? 76),
      });
    }

    return res.json({ settings: await getAllSettings() });
  })
);

app.put(
  '/api/teacher/account',
  requireTeacher,
  asyncHandler(async (req, res) => {
    const { displayName, username, currentPassword, newPassword } = req.body || {};
    const teacherRow = await queryOne('SELECT * FROM teachers WHERE id = $1', [
      req.teacher.id,
    ]);

    const nextName = String(displayName || teacherRow.display_name).trim();
    const nextUsername = String(username || teacherRow.username).trim();

    if (!nextName || !nextUsername) {
      return res
        .status(400)
        .json({ error: 'Nama tampilan dan username tidak boleh kosong.' });
    }

    const clash = await queryOne(
      'SELECT id FROM teachers WHERE LOWER(username) = LOWER($1) AND id != $2',
      [nextUsername, Number(teacherRow.id)]
    );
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

    await execute(
      'UPDATE teachers SET username = $1, display_name = $2, password_hash = $3 WHERE id = $4',
      [nextUsername, nextName, nextHash, Number(teacherRow.id)]
    );

    return res.json({
      user: {
        role: 'teacher',
        id: Number(teacherRow.id),
        username: nextUsername,
        displayName: nextName,
      },
    });
  })
);

app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Terjadi kesalahan internal server saat memproses permintaan.',
  });
});

export default app;

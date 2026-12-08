import React, { useState, useEffect, useRef, useCallback } from 'react';
import { apiRequest } from '../utils/api.js';
import { runSafeGsap } from '../utils/motion.js';
import { TimerClockIcon, SunIcon, MoonIcon } from './Icons.jsx';
import { QuestionMedia } from './QuestionMedia.jsx';

export function CbtExamRunner({
  assessmentId,
  student,
  theme,
  onToggleTheme,
  onCancel,
  onSubmitted,
}) {
  const storageKey = `fisika_cbt_draft_${student.nis}_${student.className}_${assessmentId}`;

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [assessment, setAssessment] = useState(null);
  const [questions, setQuestions] = useState([]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const startedAtRef = useRef(Date.now());
  const autoSubmittedRef = useRef(false);
  const questionCardRef = useRef(null);

  const currentQuestionId = questions[currentIdx]?.id;

  useEffect(() => {
    if (!currentQuestionId) return undefined;
    return runSafeGsap(questionCardRef, (gsap) => {
      gsap.from(questionCardRef.current, {
        y: 8,
        opacity: 0,
        duration: 0.24,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });
  }, [currentQuestionId]);

  const loadExam = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await apiRequest(`/api/student/assessments/${assessmentId}/start`);
      setAssessment(data.assessment);
      setQuestions(data.questions || []);

      let saved = null;
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) saved = JSON.parse(raw);
      } catch {
        saved = null;
      }

      const totalAllowed = Number(data.assessment.durationMinutes || 30) * 60;
      if (saved && typeof saved === 'object') {
        setAnswers(saved.answers || {});
        setFlagged(saved.flagged || {});
        const elapsed = Math.floor((Date.now() - Number(saved.startedAt || Date.now())) / 1000);
        startedAtRef.current = Number(saved.startedAt || Date.now());
        setSecondsLeft(Math.max(10, totalAllowed - Math.max(0, elapsed)));
      } else {
        startedAtRef.current = Date.now();
        setSecondsLeft(totalAllowed);
      }
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, [assessmentId, storageKey]);

  useEffect(() => {
    loadExam();
  }, [loadExam]);

  useEffect(() => {
    if (!assessment) return;
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({
          answers,
          flagged,
          startedAt: startedAtRef.current,
        })
      );
    } catch {
      // Ignore storage quota issues.
    }
  }, [answers, flagged, assessment, storageKey]);

  const handleFinalSubmit = useCallback(
    async (isAutoTimeout = false) => {
      if (submitting) return;
      setSubmitting(true);
      setSubmitError('');
      try {
        const elapsedSec = Math.max(
          1,
          Math.floor((Date.now() - startedAtRef.current) / 1000)
        );
        const res = await apiRequest(`/api/student/assessments/${assessmentId}/submit`, {
          method: 'POST',
          body: {
            answers,
            durationSeconds: elapsedSec,
            autoSubmitted: isAutoTimeout,
          },
        });
        try {
          window.localStorage.removeItem(storageKey);
        } catch {
          // Ignore storage cleanup errors.
        }
        onSubmitted(res.submission);
      } catch (err) {
        setSubmitError(err.message);
        setSubmitting(false);
      }
    },
    [answers, assessmentId, onSubmitted, storageKey, submitting]
  );

  useEffect(() => {
    if (secondsLeft === null || loading || !assessment) return undefined;
    if (secondsLeft <= 0) {
      if (!autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        handleFinalSubmit(true);
      }
      return undefined;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft, loading, assessment, handleFinalSubmit]);

  useEffect(() => {
    if (!confirmOpen) return undefined;
    function onKey(e) {
      if (e.key === 'Escape' && !submitting) {
        setConfirmOpen(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmOpen, submitting]);

  function isQuestionAnswered(q) {
    const val = answers[String(q.id)];
    if (!val) return false;
    if (q.question_type === 'multiselect') {
      const arr = Array.isArray(val.choices) ? val.choices : [];
      return arr.length > 0;
    }
    return typeof val === 'string' && val.trim().length > 0;
  }

  function formatClock(sec) {
    const s = Math.max(0, Number(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  if (loading) {
    return (
      <main className="workspace-content">
        <div className="state-box" role="status">
          <h1 style={{ fontSize: '1.2rem' }}>Menyiapkan Lembar Ujian CBT</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Memuat butir soal, tabel eksperimen, dan gambar rangkaian listrik...
          </p>
        </div>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="workspace-content">
        <div className="state-box" role="alert">
          <h1 style={{ fontSize: '1.2rem' }}>Tidak Dapat Membuka Lembar Soal</h1>
          <p style={{ color: 'var(--tone-danger-fg)' }}>{loadError}</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '8px' }}>
            <button type="button" className="btn btn-primary" onClick={loadExam}>
              Coba Muat Ulang
            </button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Kembali ke Ruang Siswa
            </button>
          </div>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentIdx];
  const answeredCount = questions.filter((q) => isQuestionAnswered(q)).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = questions.length - answeredCount;
  const isCombinedDiagnostik = assessment.assessmentType === 'diagnostik';
  const cogQuestionItems = questions
    .map((q, idx) => ({ q, idx }))
    .filter((item) => item.q.question_type === 'mcq');
  const nonCogQuestionItems = questions
    .map((q, idx) => ({ q, idx }))
    .filter((item) => item.q.question_type !== 'mcq');

  const currentAnswer = currentQuestion ? answers[String(currentQuestion.id)] : null;
  const isCurrentFlagged = currentQuestion ? Boolean(flagged[String(currentQuestion.id)]) : false;

  function selectSingleChoice(qId, key) {
    setAnswers((prev) => ({ ...prev, [String(qId)]: key }));
  }

  function toggleMultiChoice(qId, key) {
    setAnswers((prev) => {
      const existing = prev[String(qId)] || { choices: [], otherText: '' };
      const list = Array.isArray(existing.choices) ? existing.choices : [];
      const nextList = list.includes(key)
        ? list.filter((k) => k !== key)
        : [...list, key];
      return {
        ...prev,
        [String(qId)]: {
          ...existing,
          choices: nextList,
        },
      };
    });
  }

  function updateMultiOtherText(qId, text) {
    setAnswers((prev) => {
      const existing = prev[String(qId)] || { choices: ['lainnya'], otherText: '' };
      const list = Array.isArray(existing.choices) ? existing.choices : [];
      const nextList = list.includes('lainnya') ? list : [...list, 'lainnya'];
      return {
        ...prev,
        [String(qId)]: {
          choices: nextList,
          otherText: text,
        },
      };
    });
  }

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <header className="cbt-sticky-header">
        <div>
          <h1 style={{ fontSize: '1.08rem' }}>{assessment.title}</h1>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Peserta: <strong>{student.name}</strong> ({student.className} / {student.nis})
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div
            className={`timer-pill mono ${secondsLeft !== null && secondsLeft <= 120 ? 'is-urgent' : ''}`}
            role="timer"
            aria-label="Sisa waktu pengerjaan ujian"
          >
            <TimerClockIcon size={18} />
            <span>{formatClock(secondsLeft)}</span>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            <span>{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary btn-compact"
            onClick={() => setConfirmOpen(true)}
          >
            Kumpulkan Jawaban
          </button>
        </div>
      </header>

      <main className="cbt-layout">
        {currentQuestion && (
          <section
            ref={questionCardRef}
            className="panel-card"
            aria-label={`Butir soal nomor ${currentIdx + 1}`}
          >
            <div className="panel-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  Soal {currentIdx + 1} dari {questions.length}
                </span>
                {isCombinedDiagnostik && (
                  <span
                    className={`badge ${currentQuestion.question_type === 'mcq' ? 'badge-info' : 'badge-success'}`}
                  >
                    {currentQuestion.question_type === 'mcq'
                      ? 'Bagian I: Kognitif'
                      : 'Bagian II: Non-Kognitif'}
                  </span>
                )}
                <span className="badge badge-info mono">{currentQuestion.tp_code}</span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  {currentQuestion.iktp_code}
                </span>
              </div>

              <label
                className="clickable-option"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  minHeight: '44px',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: '1.5px solid var(--border-control)',
                  backgroundColor: isCurrentFlagged ? 'var(--tone-warning-bg)' : 'var(--bg-surface)',
                  color: isCurrentFlagged ? 'var(--tone-warning-fg)' : 'var(--text-primary)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                }}
              >
                <input
                  type="checkbox"
                  checked={isCurrentFlagged}
                  onChange={(e) =>
                    setFlagged((prev) => ({
                      ...prev,
                      [String(currentQuestion.id)]: e.target.checked,
                    }))
                  }
                />
                <span>Tandai Ragu-ragu</span>
              </label>
            </div>

            <div className="panel-body">
              {currentQuestion.question_type !== 'mcq' && (
                <div className="alert-banner alert-info" style={{ marginBottom: '14px' }}>
                  <span>
                    <strong>Bagian Angket Non-Kognitif:</strong> Jawablah dengan jujur sesuai
                    kondisimu. Tidak ada jawaban benar atau salah pada bagian ini.
                  </span>
                </div>
              )}

              <p style={{ fontSize: '1rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>
                {currentQuestion.prompt}
              </p>

              <QuestionMedia
                tableData={currentQuestion.table_data}
                images={currentQuestion.images}
              />

              {currentQuestion.question_type === 'multiselect' ? (
                <div className="option-list" role="group" aria-label="Pilihan dukungan belajar">
                  {currentQuestion.options.map((opt) => {
                    const selectedList = Array.isArray(currentAnswer?.choices)
                      ? currentAnswer.choices
                      : [];
                    const checked = selectedList.includes(opt.key);
                    return (
                      <div key={opt.key} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label className={`option-card clickable-option ${checked ? 'is-selected' : ''}`}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleMultiChoice(currentQuestion.id, opt.key)}
                            style={{ width: '20px', height: '20px', marginTop: '3px', flexShrink: 0 }}
                          />
                          <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{opt.text}</span>
                        </label>
                        {opt.key === 'lainnya' && checked && (
                          <div className="field-group" style={{ paddingLeft: '12px' }}>
                            <label
                              className="field-label"
                              htmlFor={`other-support-${currentQuestion.id}`}
                            >
                              Tuliskan dukungan belajar lain yang kamu perlukan
                            </label>
                            <input
                              id={`other-support-${currentQuestion.id}`}
                              type="text"
                              className="input-control"
                              placeholder="Contoh: simulasi interaktif PhET atau rangkuman rumus"
                              value={currentAnswer?.otherText || ''}
                              onChange={(e) =>
                                updateMultiOtherText(currentQuestion.id, e.target.value)
                              }
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="option-list" role="radiogroup" aria-label="Pilihan jawaban">
                  {currentQuestion.options.map((opt) => {
                    const selected = currentAnswer === opt.key;
                    return (
                      <label
                        key={opt.key}
                        className={`option-card clickable-option ${selected ? 'is-selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name={`question_${currentQuestion.id}`}
                          value={opt.key}
                          checked={selected}
                          onChange={() => selectSingleChoice(currentQuestion.id, opt.key)}
                          className="sr-only"
                        />
                        <span className="option-key-box mono" aria-hidden="true">
                          {opt.key}
                        </span>
                        <span style={{ fontSize: '0.95rem', paddingTop: '3px' }}>{opt.text}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              <div
                style={{
                  marginTop: '24px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                >
                  Soal Sebelumnya
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  >
                    Soal Berikutnya
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setConfirmOpen(true)}
                  >
                    Selesai &amp; Kumpulkan
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        <aside className="panel-card" aria-label="Navigasi nomor soal">
          <div className="panel-header">
            <h2 style={{ fontSize: '0.975rem' }}>Peta Nomor Soal</h2>
            <span className="badge badge-info mono">
              {answeredCount}/{questions.length} Terisi
            </span>
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {isCombinedDiagnostik && nonCogQuestionItems.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    BAGIAN I: KOGNITIF ({cogQuestionItems.length} BUTIR)
                  </div>
                  <div className="qnav-grid">
                    {cogQuestionItems.map(({ q, idx }) => {
                      const answered = isQuestionAnswered(q);
                      const isFlag = Boolean(flagged[String(q.id)]);
                      const isCurr = idx === currentIdx;
                      let cls = 'qnav-btn mono';
                      if (isFlag) cls += ' is-flagged';
                      else if (answered) cls += ' is-answered';
                      if (isCurr) cls += ' is-current';

                      return (
                        <button
                          key={q.id}
                          type="button"
                          className={cls}
                          aria-label={`Nomor ${idx + 1}${isFlag ? ', ditandai ragu-ragu' : answered ? ', sudah dijawab' : ', belum dijawab'}`}
                          aria-current={isCurr ? 'step' : undefined}
                          onClick={() => setCurrentIdx(idx)}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    BAGIAN II: ANGKET NON-KOGNITIF ({nonCogQuestionItems.length} BUTIR)
                  </div>
                  <div className="qnav-grid">
                    {nonCogQuestionItems.map(({ q, idx }) => {
                      const answered = isQuestionAnswered(q);
                      const isFlag = Boolean(flagged[String(q.id)]);
                      const isCurr = idx === currentIdx;
                      let cls = 'qnav-btn mono';
                      if (isFlag) cls += ' is-flagged';
                      else if (answered) cls += ' is-answered';
                      if (isCurr) cls += ' is-current';

                      return (
                        <button
                          key={q.id}
                          type="button"
                          className={cls}
                          aria-label={`Nomor ${idx + 1}${isFlag ? ', ditandai ragu-ragu' : answered ? ', sudah dijawab' : ', belum dijawab'}`}
                          aria-current={isCurr ? 'step' : undefined}
                          onClick={() => setCurrentIdx(idx)}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="qnav-grid">
                {questions.map((q, idx) => {
                  const answered = isQuestionAnswered(q);
                  const isFlag = Boolean(flagged[String(q.id)]);
                  const isCurr = idx === currentIdx;
                  let cls = 'qnav-btn mono';
                  if (isFlag) cls += ' is-flagged';
                  else if (answered) cls += ' is-answered';
                  if (isCurr) cls += ' is-current';

                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={cls}
                      aria-label={`Nomor ${idx + 1}${isFlag ? ', ditandai ragu-ragu' : answered ? ', sudah dijawab' : ', belum dijawab'}`}
                      aria-current={isCurr ? 'step' : undefined}
                      onClick={() => setCurrentIdx(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            )}

            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div>Hijau: Sudah dijawab ({answeredCount})</div>
              <div>Kuning: Ditandai ragu-ragu ({flaggedCount})</div>
              <div>Netral: Belum dijawab ({unansweredCount})</div>
            </div>

            <div
              style={{
                paddingTop: '12px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setConfirmOpen(true)}
              >
                Kumpulkan Ujian Sekarang
              </button>
              <button type="button" className="btn btn-secondary" onClick={onCancel}>
                Simpan Draf &amp; Keluar Sementara
              </button>
            </div>
          </div>
        </aside>
      </main>

      {confirmOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) setConfirmOpen(false);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h2 id="confirm-submit-title" style={{ fontSize: '1.125rem' }}>
                Konfirmasi Pengumpulan Jawaban
              </h2>
            </div>
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p>
                Kamu telah mengisi <strong>{answeredCount}</strong> dari{' '}
                <strong>{questions.length}</strong> butir pada <strong>{assessment.title}</strong>.
              </p>

              {unansweredCount > 0 && (
                <div className="alert-banner alert-warning">
                  <span>
                    Masih ada <strong>{unansweredCount} soal</strong> yang belum diisi. Soal kosong
                    akan bernilai 0.
                  </span>
                </div>
              )}

              {flaggedCount > 0 && (
                <div className="alert-banner alert-info">
                  <span>
                    Terdapat <strong>{flaggedCount} soal</strong> yang masih berstatus ragu-ragu.
                  </span>
                </div>
              )}

              {submitError && (
                <div className="alert-banner alert-danger" role="alert">
                  <span>{submitError}</span>
                </div>
              )}

              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Setelah dikumpulkan, nilai akhir dan pemetaan hasilmu akan langsung ditampilkan.
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={submitting}
                onClick={() => setConfirmOpen(false)}
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={submitting}
                onClick={() => handleFinalSubmit(false)}
              >
                {submitting ? 'Menilai Jawaban...' : 'Ya, Kumpulkan Sekarang'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

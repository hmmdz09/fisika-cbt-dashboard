import React, { useState, useEffect, useRef } from 'react';
import {
  apiRequest,
  getInitials,
  toneToBadgeClass,
  categoryToTone,
  formatDateTime,
} from '../utils/api.js';
import { runSafeGsap } from '../utils/motion.js';
import {
  CircuitMarkIcon,
  SunIcon,
  MoonIcon,
  TimerClockIcon,
  QuestionBankIcon,
  CheckMarkIcon,
} from './Icons.jsx';
import { CbtExamRunner } from './CbtExamRunner.jsx';
import { ResultReport } from './ResultReport.jsx';

export function StudentWorkspace({
  bootstrap,
  user,
  initialSubmissions = [],
  initialAssessmentId = null,
  theme,
  onToggleTheme,
  onLogout,
}) {
  const [unlockedIds, setUnlockedIds] = useState(user.unlockedIds || []);
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [activeExamId, setActiveExamId] = useState(() => {
    if (!initialAssessmentId) return null;
    const alreadyDone = initialSubmissions.some(
      (s) => s.assessmentId === initialAssessmentId
    );
    return alreadyDone ? null : initialAssessmentId;
  });
  const [selectedSubmission, setSelectedSubmission] = useState(() => {
    if (initialAssessmentId) {
      const match = initialSubmissions.find(
        (s) => s.assessmentId === initialAssessmentId
      );
      if (match) return match;
    }
    return null;
  });

  const [tokenInput, setTokenInput] = useState('');
  const [unlocking, setUnlocking] = useState(false);
  const [unlockMsg, setUnlockMsg] = useState({ type: '', text: '' });

  const workspaceRef = useRef(null);

  useEffect(() => {
    if (activeExamId) return undefined;
    return runSafeGsap(workspaceRef, (gsap) => {
      gsap.from('.gsap-student-card', {
        y: 14,
        opacity: 0,
        duration: 0.36,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });
  }, [activeExamId, selectedSubmission]);

  const appName = bootstrap?.settings?.appName || 'FisikaCBT';
  const subjectLabel = bootstrap?.settings?.subjectLabel || 'Fisika Fase F: Rangkaian Listrik';
  const assessments = bootstrap?.assessments || [];

  async function handleUnlockToken(e) {
    e.preventDefault();
    setUnlockMsg({ type: '', text: '' });
    if (!tokenInput.trim()) {
      setUnlockMsg({ type: 'danger', text: 'Masukkan kode token terlebih dahulu.' });
      return;
    }
    setUnlocking(true);
    try {
      const res = await apiRequest('/api/student/unlock', {
        method: 'POST',
        body: { tokenCode: tokenInput },
      });
      setUnlockedIds(res.unlockedIds || []);
      setTokenInput('');

      const done = submissions.find((s) => s.assessmentId === res.assessmentId);
      if (done) {
        setSelectedSubmission(done);
        setUnlockMsg({
          type: 'info',
          text: 'Kamu sudah menyelesaikan paket tersebut. Menampilkan hasil nilaimu.',
        });
      } else {
        setUnlockMsg({
          type: 'success',
          text: 'Token berhasil diverifikasi. Klik tombol Mulai Kerjakan pada paket yang terbuka.',
        });
      }
    } catch (err) {
      setUnlockMsg({ type: 'danger', text: err.message });
    } finally {
      setUnlocking(false);
    }
  }

  if (activeExamId) {
    return (
      <CbtExamRunner
        assessmentId={activeExamId}
        student={user}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onCancel={() => setActiveExamId(null)}
        onSubmitted={(newSubmission) => {
          setSubmissions((prev) => [
            newSubmission,
            ...prev.filter((s) => s.id !== newSubmission.id),
          ]);
          setActiveExamId(null);
          setSelectedSubmission(newSubmission);
        }}
      />
    );
  }

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <header className="topbar">
        <div className="topbar-left">
          <span className="sidebar-brand-mark">
            <CircuitMarkIcon size={18} />
          </span>
          <div>
            <div style={{ fontWeight: 700 }}>{appName}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              {subjectLabel}
            </div>
          </div>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            <span className="theme-btn-label">
              {theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            </span>
          </button>

          <div className="user-chip">
            <span
              className="avatar-initials"
              role="img"
              aria-label={`Siswa aktif: ${user.name}`}
              title={`${user.name} (${user.className} | ${user.nis})`}
            >
              {getInitials(user.name)}
            </span>
            <div className="user-chip-meta">
              <div style={{ fontWeight: 700 }}>{user.name}</div>
              <div style={{ color: 'var(--text-secondary)' }}>
                {user.className} | {user.nis}
              </div>
            </div>
          </div>

          <button type="button" className="btn btn-secondary btn-compact" onClick={onLogout}>
            Keluar
          </button>
        </div>
      </header>

      <div className="hero-band">
        <div className="hero-band-inner">
          <div>
            <h1>Ruang Asesmen Siswa</h1>
            <p className="hero-band-subtitle">
              Pilih asesmen yang telah dibuka menggunakan token dari gurumu atau tinjau hasil
              pengerjaanmu.
            </p>
          </div>
          {selectedSubmission && (
            <button
              type="button"
              className="btn btn-on-banner"
              onClick={() => setSelectedSubmission(null)}
            >
              Kembali ke Daftar Paket Ujian
            </button>
          )}
        </div>
      </div>

      <main className="workspace-content has-overlap" ref={workspaceRef}>
        {selectedSubmission ? (
          <ResultReport submission={selectedSubmission} isTeacherView={false} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <section className="panel-card" aria-label="Buka paket ujian dengan token">
              <div className="panel-body">
                <form
                  onSubmit={handleUnlockToken}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div className="field-group" style={{ flex: '1 1 260px' }}>
                    <label className="field-label" htmlFor="unlock-token-field">
                      Punya Kode Token Paket Ujian Lain?
                    </label>
                    <input
                      id="unlock-token-field"
                      type="text"
                      className="input-control mono"
                      placeholder="Ketik kode token dari guru"
                      value={tokenInput}
                      onChange={(e) => setTokenInput(e.target.value.toUpperCase())}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={unlocking}>
                    {unlocking ? 'Memeriksa...' : 'Buka Paket Ujian'}
                  </button>
                </form>

                {unlockMsg.text && (
                  <div
                    className={`alert-banner alert-${unlockMsg.type || 'info'}`}
                    role="status"
                    style={{ marginTop: '12px' }}
                  >
                    <span>{unlockMsg.text}</span>
                  </div>
                )}
              </div>
            </section>

            <section
              aria-label="Daftar paket asesmen"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '18px',
              }}
            >
              {assessments.map((asmt) => {
                const completedSub = submissions.find((s) => s.assessmentId === asmt.id);
                const isUnlocked = unlockedIds.includes(asmt.id);

                return (
                  <article
                    key={asmt.id}
                    className="panel-card gsap-student-card"
                    style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  >
                    <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                        <span className="badge badge-info mono">
                          {asmt.assessmentType === 'sumatif'
                            ? 'Asesmen Sumatif'
                            : asmt.assessmentType === 'diagnostik'
                              ? 'Diagnostik Kognitif & Non-Kognitif'
                              : asmt.assessmentType === 'diagnostik_kognitif'
                                ? 'Diagnostik Kognitif'
                                : 'Diagnostik Non-Kognitif'}
                        </span>
                        {completedSub ? (
                          <span className="badge badge-success">
                            <CheckMarkIcon /> Selesai Dikerjakan
                          </span>
                        ) : isUnlocked ? (
                          <span className="badge badge-success">Token Terbuka</span>
                        ) : (
                          <span className="badge badge-warning">Butuh Token</span>
                        )}
                      </div>

                      <h2 style={{ fontSize: '1.125rem' }}>{asmt.title}</h2>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                        {asmt.subtitle}
                      </p>

                      <div
                        style={{
                          display: 'flex',
                          gap: '14px',
                          fontSize: '0.825rem',
                          color: 'var(--text-secondary)',
                          marginTop: '4px',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          <QuestionBankIcon size={15} />
                          <span className="mono">{asmt.questionCount}</span> butir
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          <TimerClockIcon size={15} />
                          <span className="mono">{asmt.durationMinutes}</span> menit
                        </span>
                      </div>

                      {completedSub && (
                        <div
                          style={{
                            marginTop: '8px',
                            padding: '10px 12px',
                            borderRadius: '8px',
                            backgroundColor: 'var(--bg-subtle)',
                            border: '1px solid var(--border-subtle)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                          }}
                        >
                          <div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                              {asmt.assessmentType === 'diagnostik' ? 'Nilai Kognitif' : 'Nilai diperoleh'}
                            </div>
                            <div className="mono" style={{ fontWeight: 700, fontSize: '1.2rem' }}>
                              {asmt.assessmentType === 'diagnostik_non_kognitif'
                                ? `${completedSub.score} / ${completedSub.maxScore}`
                                : completedSub.percentage}
                            </div>
                            {completedSub.result?.nonCognitive && (
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                Non-Kognitif: <strong className="mono">{completedSub.result.nonCognitive.score}/{completedSub.result.nonCognitive.maxScore}</strong> ({completedSub.result.nonCognitive.category})
                              </div>
                            )}
                          </div>
                          <span className={toneToBadgeClass(categoryToTone(completedSub.category))}>
                            {completedSub.category}
                          </span>
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        padding: '14px 20px',
                        borderTop: '1px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-subtle)',
                      }}
                    >
                      {completedSub ? (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          style={{ width: '100%' }}
                          onClick={() => setSelectedSubmission(completedSub)}
                        >
                          Lihat Rincian Nilai &amp; Pembahasan
                        </button>
                      ) : !asmt.isActive ? (
                        <button type="button" className="btn btn-secondary" style={{ width: '100%' }} disabled>
                          Paket Sedang Ditutup Guru
                        </button>
                      ) : isUnlocked ? (
                        <button
                          type="button"
                          className="btn btn-primary"
                          style={{ width: '100%' }}
                          onClick={() => setActiveExamId(asmt.id)}
                        >
                          Mulai Kerjakan ({asmt.durationMinutes} Menit)
                        </button>
                      ) : (
                        <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                          Masukkan kode token paket ini pada kolom di atas untuk membuka soal.
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </section>

            <section className="panel-card" aria-label="Riwayat pengerjaan siswa">
              <div className="panel-header">
                <h2 style={{ fontSize: '1.05rem' }}>Riwayat Pengumpulan Asesmen Kamu</h2>
              </div>
              {submissions.length === 0 ? (
                <div className="panel-body">
                  <div className="state-box">
                    <h3 style={{ fontSize: '1rem' }}>Belum Ada Asesmen yang Dikumpulkan</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      Masukkan token dari guru dan selesaikan salah satu paket ujian di atas untuk
                      melihat nilai serta capaianmu secara langsung.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">Paket Asesmen</th>
                        <th scope="col">Nilai</th>
                        <th scope="col">Kategori / KKTP</th>
                        <th scope="col">Waktu Pengumpulan</th>
                        <th scope="col">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((sub) => (
                        <tr key={sub.id}>
                          <td style={{ fontWeight: 600 }}>{sub.assessmentTitle}</td>
                          <td className="mono" style={{ fontWeight: 700 }}>
                            {sub.assessmentType === 'diagnostik_non_kognitif'
                              ? `${sub.score} / ${sub.maxScore}`
                              : sub.percentage}
                          </td>
                          <td>
                            <span className={toneToBadgeClass(categoryToTone(sub.category))}>
                              {sub.category}
                            </span>
                          </td>
                          <td>{formatDateTime(sub.submittedAt)}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-secondary btn-compact"
                              onClick={() => setSelectedSubmission(sub)}
                            >
                              Buka Laporan
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

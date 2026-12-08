import React, { useState, useEffect, useRef } from 'react';
import { apiRequest, setStoredToken } from '../utils/api.js';
import { runSafeGsap } from '../utils/motion.js';
import {
  CircuitMarkIcon,
  SunIcon,
  MoonIcon,
  TimerClockIcon,
  QuestionBankIcon,
  UserProfileIcon,
  LockKeyIcon,
  TokenTicketIcon,
  IdNumberIcon,
} from './Icons.jsx';

export function AuthLanding({ bootstrap, theme, onToggleTheme, onAuthenticated }) {
  const [roleTab, setRoleTab] = useState('student');

  const classes = bootstrap?.settings?.classes || ['XI Fisika 1'];
  const [studentName, setStudentName] = useState('');
  const [studentNis, setStudentNis] = useState('');
  const [studentClass, setStudentClass] = useState(classes[0] || 'XI Fisika 1');
  const [tokenCode, setTokenCode] = useState('');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const pageRef = useRef(null);
  const formPanelRef = useRef(null);

  useEffect(() => {
    return runSafeGsap(pageRef, (gsap) => {
      gsap.from('.auth-main', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.auth-stage-orb, .auth-panel-sphere, .auth-card-sphere', {
        scale: 0.88,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.gsap-auth-stagger', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        delay: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });
  }, []);

  useEffect(() => {
    return runSafeGsap(formPanelRef, (gsap) => {
      gsap.from('.gsap-role-form', {
        y: 10,
        opacity: 0,
        duration: 0.28,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });
  }, [roleTab]);

  const appName = bootstrap?.settings?.appName || 'FisikaCBT';
  const schoolName = bootstrap?.settings?.schoolName || 'Evaluasi Pembelajaran Fisika';
  const subjectLabel = bootstrap?.settings?.subjectLabel || 'Fisika Fase F: Rangkaian Listrik';
  const assessments = bootstrap?.assessments || [];

  async function handleStudentSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/auth/student/login', {
        method: 'POST',
        body: {
          name: studentName,
          nis: studentNis,
          className: studentClass,
          tokenCode,
        },
      });
      setStoredToken(data.token);
      onAuthenticated({
        user: data.user,
        submissions: data.submissions || [],
        matchedAssessmentId: data.matchedAssessmentId || null,
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleTeacherSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/auth/teacher/login', {
        method: 'POST',
        body: { username, password },
      });
      setStoredToken(data.token);
      onAuthenticated({ user: data.user, submissions: [] });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page" ref={pageRef}>
      <a href="#main-login-content" className="skip-link">
        Lewati ke formulir masuk
      </a>

      <header className="auth-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            className="sidebar-brand-mark"
            style={{ backgroundColor: '#005ec4' }}
          >
            <CircuitMarkIcon size={19} />
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{appName}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              {schoolName}
            </div>
          </div>
        </div>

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
      </header>

      <div className="auth-main-wrap">
        <div className="auth-stage-orb auth-stage-orb--top" aria-hidden="true" />
        <div className="auth-stage-orb auth-stage-orb--bottom" aria-hidden="true" />

        <main id="main-login-content" className="auth-main">
          <section className="auth-showcase-panel">
            <div className="auth-panel-sphere auth-panel-sphere--tr" aria-hidden="true" />
            <div className="auth-panel-sphere auth-panel-sphere--bl" aria-hidden="true" />

            <div className="auth-showcase-content">
              <div>
                <span className="auth-subject-chip mono gsap-auth-stagger">{subjectLabel}</span>
                <h1
                  className="gsap-auth-stagger"
                  style={{
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)',
                    marginTop: '12px',
                    color: '#ffffff',
                  }}
                >
                  Portal Asesmen Diagnostik dan Sumatif Berbasis Komputer
                </h1>
                <p
                  className="gsap-auth-stagger"
                  style={{
                    marginTop: '10px',
                    color: '#ffffff',
                    opacity: 0.94,
                    fontSize: '0.95rem',
                  }}
                >
                  Siswa mengerjakan soal sesuai token yang dibagikan di kelas dan menerima hasil
                  nilai beserta pemetaan capaian sesaat setelah mengumpulkan jawaban. Guru
                  mengelola soal, token, serta menganalisis miskonsepsi dan capaian KKTP secara
                  langsung.
                </p>
              </div>

              <div className="auth-packages-box gsap-auth-stagger">
                <div className="panel-header">
                  <h2 style={{ fontSize: '1rem' }}>Paket Asesmen Tersedia</h2>
                  <span className="badge badge-info mono">
                    {assessments.filter((a) => a.isActive).length} Aktif
                  </span>
                </div>
                <div
                  className="panel-body"
                  style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '16px' }}
                >
                  {assessments.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Belum ada paket asesmen yang terdaftar di database.
                    </p>
                  ) : (
                    assessments.map((asmt) => (
                      <div
                        key={asmt.id}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '8px',
                          border: '1px solid var(--border-subtle)',
                          backgroundColor: 'var(--bg-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{asmt.title}</div>
                          <div
                            style={{
                              fontSize: '0.8125rem',
                              color: 'var(--text-secondary)',
                              marginTop: '2px',
                            }}
                          >
                            {asmt.subtitle}
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '14px',
                              marginTop: '7px',
                              fontSize: '0.8rem',
                              color: 'var(--text-secondary)',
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
                        </div>
                        <span className={asmt.isActive ? 'badge badge-success' : 'badge badge-danger'}>
                          {asmt.isActive ? 'Dibuka' : 'Ditutup'}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="auth-card" aria-label="Formulir autentikasi pengguna">
            <div className="auth-card-sphere" aria-hidden="true" />

            <div className="auth-card-inner" ref={formPanelRef}>
              <div className="role-tabs" role="tablist" aria-label="Pilih peran pengguna">
                <button
                  type="button"
                  role="tab"
                  aria-selected={roleTab === 'student'}
                  className={`role-tab ${roleTab === 'student' ? 'is-active' : ''}`}
                  onClick={() => {
                    setRoleTab('student');
                    setErrorMsg('');
                  }}
                >
                  Ruang Siswa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={roleTab === 'teacher'}
                  className={`role-tab ${roleTab === 'teacher' ? 'is-active' : ''}`}
                  onClick={() => {
                    setRoleTab('teacher');
                    setErrorMsg('');
                  }}
                >
                  Dashboard Guru
                </button>
              </div>

              {errorMsg && (
                <div className="alert-banner alert-danger" role="alert" style={{ marginBottom: '16px' }}>
                  <span>{errorMsg}</span>
                </div>
              )}

              {roleTab === 'student' ? (
                <form
                  className="gsap-role-form"
                  onSubmit={handleStudentSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
                >
                  <div>
                    <h2 style={{ fontSize: '1.25rem' }}>Masuk Peserta Didik</h2>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                      Isi identitas kelas dan masukkan kode token ujian yang diberikan oleh guru.
                    </p>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="student-name-input">
                      Nama Lengkap Siswa
                    </label>
                    <div className="input-icon-wrap">
                      <span className="input-leading-icon">
                        <UserProfileIcon size={17} />
                      </span>
                      <input
                        id="student-name-input"
                        className="input-control has-leading-icon"
                        type="text"
                        autoComplete="name"
                        placeholder="Masukkan nama lengkap sesuai daftar hadir"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    <div className="field-group">
                      <label className="field-label" htmlFor="student-nis-input">
                        NIS / Nomor Absen
                      </label>
                      <div className="input-icon-wrap">
                        <span className="input-leading-icon">
                          <IdNumberIcon size={17} />
                        </span>
                        <input
                          id="student-nis-input"
                          className="input-control mono has-leading-icon"
                          type="text"
                          placeholder="Contoh: 10294"
                          value={studentNis}
                          onChange={(e) => setStudentNis(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="field-group">
                      <label className="field-label" htmlFor="student-class-select">
                        Kelas
                      </label>
                      <select
                        id="student-class-select"
                        className="select-control"
                        value={studentClass}
                        onChange={(e) => setStudentClass(e.target.value)}
                      >
                        {classes.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="student-token-input">
                      Kode Token Ujian
                    </label>
                    <div className="input-icon-wrap">
                      <span className="input-leading-icon">
                        <TokenTicketIcon size={17} />
                      </span>
                      <input
                        id="student-token-input"
                        className="input-control mono has-leading-icon"
                        type="text"
                        placeholder="Masukkan kode token dari guru"
                        value={tokenCode}
                        onChange={(e) => setTokenCode(e.target.value.toUpperCase())}
                      />
                    </div>
                    <span className="field-hint">
                      Kosongkan hanya jika kamu sudah pernah mengerjakan ujian dan ingin melihat
                      riwayat nilai.
                    </span>
                  </div>

                  <button type="submit" className="btn btn-amber-cta" disabled={submitting}>
                    {submitting ? 'Memverifikasi data siswa...' : 'Masuk ke Ruang Ujian'}
                  </button>
                </form>
              ) : (
                <form
                  className="gsap-role-form"
                  onSubmit={handleTeacherSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
                >
                  <div>
                    <h2 style={{ fontSize: '1.25rem' }}>Masuk Pengelola Guru</h2>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                      Kelola bank soal, aktifkan token ujian, dan pantau rekap nilai serta
                      miskonsepsi siswa.
                    </p>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="teacher-username-input">
                      Username Guru
                    </label>
                    <div className="input-icon-wrap">
                      <span className="input-leading-icon">
                        <UserProfileIcon size={17} />
                      </span>
                      <input
                        id="teacher-username-input"
                        className="input-control has-leading-icon"
                        type="text"
                        autoComplete="username"
                        placeholder="Masukkan username guru"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="teacher-password-input">
                      Kata Sandi
                    </label>
                    <div className="input-icon-wrap">
                      <span className="input-leading-icon">
                        <LockKeyIcon size={17} />
                      </span>
                      <input
                        id="teacher-password-input"
                        className="input-control has-leading-icon has-trailing-btn"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Masukkan kata sandi"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle-btn"
                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? 'TUTUP' : 'LIHAT'}
                      </button>
                    </div>
                    <span className="field-hint">
                      Akun awal bawaan instalasi lokal: username <code className="mono">guru</code>{' '}
                      dan sandi <code className="mono">fisika123</code> (dapat diubah di menu
                      Pengaturan).
                    </span>
                  </div>

                  <button type="submit" className="btn btn-amber-cta" disabled={submitting}>
                    {submitting ? 'Memeriksa kredensial...' : 'Buka Dashboard Guru'}
                  </button>
                </form>
              )}
            </div>
          </section>
        </main>
      </div>

      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '16px 24px',
          borderTop: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
          fontSize: '0.8125rem',
          color: 'var(--text-secondary)',
          textAlign: 'center',
        }}
      >
        {appName} | {subjectLabel} ({schoolName})
      </footer>
    </div>
  );
}

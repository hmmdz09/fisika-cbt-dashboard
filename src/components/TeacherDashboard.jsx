import React, { useState, useEffect, useCallback, useRef } from 'react';
import { apiRequest, getInitials } from '../utils/api.js';
import { runSafeGsap } from '../utils/motion.js';
import {
  CircuitMarkIcon,
  DashboardGridIcon,
  ScoreTableIcon,
  AnalyticsBarIcon,
  QuestionBankIcon,
  SettingsSliderIcon,
  SunIcon,
  MoonIcon,
  MenuBarsIcon,
} from './Icons.jsx';
import { OverviewPanel } from './teacher/OverviewPanel.jsx';
import { ScoresPanel } from './teacher/ScoresPanel.jsx';
import { AnalyticsPanel } from './teacher/AnalyticsPanel.jsx';
import { QuestionBankPanel } from './teacher/QuestionBankPanel.jsx';
import { SettingsPanel } from './teacher/SettingsPanel.jsx';
import { ResultReport } from './ResultReport.jsx';

const NAV_ITEMS = [
  {
    key: 'overview',
    label: 'Ringkasan & Token',
    title: 'Ringkasan Asesmen & Kontrol Token',
    subtitle: 'Kelola status pembukaan paket ujian, salin token siswa, dan pantau kiriman nilai terbaru.',
    icon: DashboardGridIcon,
  },
  {
    key: 'scores',
    label: 'Nilai Siswa',
    title: 'Rekapitulasi Nilai Siswa',
    subtitle: 'Periksa rincian jawaban setiap peserta didik, filter per kelas, dan unduh rekap CSV.',
    icon: ScoreTableIcon,
  },
  {
    key: 'analytics',
    label: 'Analisis & KKTP',
    title: 'Analisis Pedagogis: KKTP, Miskonsepsi & Non-Kognitif',
    subtitle: 'Pemetaan otomatis penguasaan TP 1 s.d. TP 8, indikasi miskonsepsi, dan profil belajar.',
    icon: AnalyticsBarIcon,
  },
  {
    key: 'questions',
    label: 'Bank Soal & Rubrik',
    title: 'Pengelolaan Bank Soal & Pedoman Penskoran',
    subtitle: 'Sunting soal, gambar rangkaian, opsi jawaban, kunci, serta catatan miskonsepsi.',
    icon: QuestionBankIcon,
  },
  {
    key: 'settings',
    label: 'Pengaturan Web',
    title: 'Pengaturan Website, Kelas & Akun Guru',
    subtitle: 'Sesuaikan identitas platform, daftar kelas aktif, batas kategori nilai, dan sandi guru.',
    icon: SettingsSliderIcon,
  },
];

export function TeacherDashboard({
  bootstrap,
  user,
  theme,
  onToggleTheme,
  onLogout,
  onSettingsUpdated,
  onUserUpdated,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [questionTargetId, setQuestionTargetId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [overview, setOverview] = useState(null);

  const [detailSubmission, setDetailSubmission] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const mainWorkspaceRef = useRef(null);
  const isFirstOverviewReady = Boolean(!loading && overview);

  useEffect(() => {
    if (!isFirstOverviewReady) return undefined;
    return runSafeGsap(mainWorkspaceRef, (gsap) => {
      gsap.from('.gsap-panel-enter', {
        y: 12,
        opacity: 0,
        duration: 0.32,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      if (activeTab === 'overview') {
        gsap.from('.metric-card', {
          y: 14,
          opacity: 0,
          duration: 0.38,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }
    });
  }, [activeTab, isFirstOverviewReady]);

  const fetchOverview = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await apiRequest('/api/teacher/overview');
      setOverview(data);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') {
        setMobileNavOpen(false);
        setDetailSubmission(null);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  async function openSubmissionModal(submissionId) {
    setLoadingDetail(true);
    try {
      const res = await apiRequest(`/api/teacher/submissions/${submissionId}`);
      setDetailSubmission(res.submission);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoadingDetail(false);
    }
  }

  const appName = bootstrap?.settings?.appName || 'FisikaCBT';
  const schoolName = bootstrap?.settings?.schoolName || 'Laboratorium Evaluasi Fisika';
  const currentNav = NAV_ITEMS.find((n) => n.key === activeTab) || NAV_ITEMS[0];

  return (
    <div className="app-shell">
      <a href="#teacher-main-workspace" className="skip-link">
        Lewati ke konten utama dashboard
      </a>

      <div
        className={`sidebar-backdrop ${mobileNavOpen ? 'is-open' : ''}`}
        onClick={() => setMobileNavOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`sidebar ${mobileNavOpen ? 'is-open' : ''}`}
        aria-label="Navigasi utama guru"
      >
        <div className="sidebar-brand">
          <span className="sidebar-brand-mark">
            <CircuitMarkIcon size={19} />
          </span>
          <div>
            <div className="sidebar-brand-title">{appName}</div>
            <div className="sidebar-brand-sub">Panel Pengelola Guru</div>
          </div>
        </div>

        <div className="sidebar-section-label">MENU PENGELOLAAN</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const IconComp = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                className={`sidebar-link ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setActiveTab(item.key);
                  setMobileNavOpen(false);
                }}
              >
                <IconComp size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div style={{ fontWeight: 600, color: 'var(--text-sidebar)' }}>{schoolName}</div>
          <div style={{ marginTop: '2px' }}>{bootstrap?.settings?.subjectLabel}</div>
        </div>
      </aside>

      <div className="shell-main-col">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="btn btn-secondary btn-compact mobile-menu-btn"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((v) => !v)}
            >
              <MenuBarsIcon />
              <span>Menu</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={fetchOverview}
              disabled={loading}
            >
              {loading ? 'Memperbarui...' : 'Segarkan Data'}
            </button>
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
                aria-label={`Pengguna aktif: ${user.displayName}`}
                title={`${user.displayName} (@${user.username})`}
              >
                {getInitials(user.displayName)}
              </span>
              <div className="user-chip-meta">
                <div style={{ fontWeight: 700 }}>{user.displayName}</div>
                <div style={{ color: 'var(--text-secondary)' }}>@{user.username}</div>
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
              <h1>{currentNav.title}</h1>
              <p className="hero-band-subtitle">{currentNav.subtitle}</p>
            </div>
            {activeTab !== 'questions' && (
              <button
                type="button"
                className="btn btn-on-banner"
                onClick={() => setActiveTab('questions')}
              >
                Kelola Bank Soal
              </button>
            )}
          </div>
        </div>

        <main
          ref={mainWorkspaceRef}
          id="teacher-main-workspace"
          className={`workspace-content ${activeTab === 'overview' ? 'has-overlap' : ''}`}
          style={activeTab !== 'overview' ? { marginTop: '-34px', paddingTop: 0 } : undefined}
        >
          {loadError && (
            <div className="alert-banner alert-danger" role="alert" style={{ marginBottom: '16px' }}>
              <span>{loadError}</span>
              <button type="button" className="btn btn-secondary btn-compact" onClick={fetchOverview}>
                Coba Lagi
              </button>
            </div>
          )}

          {loading && !overview ? (
            <div className="panel-card">
              <div className="panel-body">
                <div className="state-box" role="status">
                  <h2 style={{ fontSize: '1.1rem' }}>Memuat Dashboard Guru</h2>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Mengambil data paket asesmen, nilai siswa, dan analitik ketercapaian TP...
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="gsap-panel-enter" key={activeTab}>
              {activeTab === 'overview' && (
                <OverviewPanel
                  overview={overview}
                  onRefresh={fetchOverview}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                  onOpenQuestionsFor={(id) => {
                    setQuestionTargetId(id);
                    setActiveTab('questions');
                  }}
                  onViewSubmissionId={openSubmissionModal}
                />
              )}

              {activeTab === 'scores' && (
                <ScoresPanel
                  assessments={overview?.assessments || []}
                  classes={bootstrap?.settings?.classes || []}
                  onViewSubmissionId={openSubmissionModal}
                  onDataChanged={fetchOverview}
                />
              )}

              {activeTab === 'analytics' && (
                <AnalyticsPanel
                  analytics={overview?.analytics}
                  curriculum={bootstrap?.curriculum}
                />
              )}

              {activeTab === 'questions' && (
                <QuestionBankPanel
                  assessments={overview?.assessments || []}
                  initialAssessmentId={questionTargetId}
                  tpList={bootstrap?.curriculum?.tpList || []}
                  onDataChanged={fetchOverview}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsPanel
                  settings={bootstrap?.settings}
                  teacherUser={user}
                  onSettingsUpdated={onSettingsUpdated}
                  onUserUpdated={onUserUpdated}
                />
              )}
            </div>
          )}
        </main>
      </div>

      {(loadingDetail || detailSubmission) && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Rincian hasil pengerjaan siswa"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailSubmission(null);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '960px' }}>
            <div className="modal-header">
              <h2 style={{ fontSize: '1.12rem' }}>Rincian Lembar Jawaban &amp; Analisis Siswa</h2>
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                onClick={() => setDetailSubmission(null)}
              >
                Tutup (Esc)
              </button>
            </div>
            <div className="modal-body">
              {loadingDetail ? (
                <div className="state-box" role="status">
                  <p>Memuat rincian jawaban siswa...</p>
                </div>
              ) : (
                <ResultReport submission={detailSubmission} isTeacherView={true} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

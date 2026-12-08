import React, { useState, useEffect, useCallback } from 'react';
import { apiRequest, getStoredToken, setStoredToken } from './utils/api.js';
import { AuthLanding } from './components/AuthLanding.jsx';
import { StudentWorkspace } from './components/StudentWorkspace.jsx';
import { TeacherDashboard } from './components/TeacherDashboard.jsx';

const THEME_KEY = 'fisika_cbt_theme';

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage read errors.
  }
  return 'light';
}

export function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [bootstrap, setBootstrap] = useState(null);
  const [bootLoading, setBootLoading] = useState(true);
  const [bootError, setBootError] = useState('');

  const [currentUser, setCurrentUser] = useState(null);
  const [studentSubmissions, setStudentSubmissions] = useState([]);
  const [matchedAssessmentId, setMatchedAssessmentId] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage write errors.
    }
  }, [theme]);

  useEffect(() => {
    const appName = bootstrap?.settings?.appName;
    if (appName) {
      document.title = `${appName} - Asesmen Diagnostik & Sumatif Fisika`;
    }
  }, [bootstrap?.settings?.appName]);

  const loadInitialState = useCallback(async () => {
    setBootLoading(true);
    setBootError('');
    try {
      const publicData = await apiRequest('/api/public/bootstrap');
      setBootstrap(publicData);

      const savedToken = getStoredToken();
      if (savedToken) {
        try {
          const me = await apiRequest('/api/auth/me');
          setCurrentUser(me.user);
          setStudentSubmissions(me.submissions || []);
        } catch {
          setStoredToken('');
          setCurrentUser(null);
        }
      }
    } catch (err) {
      setBootError(err.message);
    } finally {
      setBootLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitialState();
  }, [loadInitialState]);

  async function handleLogout() {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // Proceed clearing client session even if server already expired it.
    }
    setStoredToken('');
    setCurrentUser(null);
    setStudentSubmissions([]);
    setMatchedAssessmentId(null);
    await loadInitialState();
  }

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  if (bootLoading) {
    return (
      <main className="workspace-content" style={{ paddingTop: '64px' }}>
        <div className="state-box" role="status">
          <h1 style={{ fontSize: '1.25rem' }}>Memuat Sistem Asesmen Fisika</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Menghubungkan ke server dan mengambil konfigurasi paket ujian...
          </p>
        </div>
      </main>
    );
  }

  if (bootError) {
    return (
      <main className="workspace-content" style={{ paddingTop: '64px' }}>
        <div className="state-box" role="alert">
          <h1 style={{ fontSize: '1.25rem' }}>Gagal Terhubung ke Server Asesmen</h1>
          <p style={{ color: 'var(--tone-danger-fg)' }}>{bootError}</p>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Pastikan layanan server API sedang berjalan pada port 3001, lalu muat ulang halaman.
          </p>
          <button type="button" className="btn btn-primary" onClick={loadInitialState}>
            Coba Hubungkan Ulang
          </button>
        </div>
      </main>
    );
  }

  if (!currentUser) {
    return (
      <AuthLanding
        bootstrap={bootstrap}
        theme={theme}
        onToggleTheme={toggleTheme}
        onAuthenticated={({ user, submissions, matchedAssessmentId: matchedId }) => {
          setCurrentUser(user);
          setStudentSubmissions(submissions || []);
          setMatchedAssessmentId(matchedId || null);
        }}
      />
    );
  }

  if (currentUser.role === 'teacher') {
    return (
      <TeacherDashboard
        bootstrap={bootstrap}
        user={currentUser}
        theme={theme}
        onToggleTheme={toggleTheme}
        onLogout={handleLogout}
        onSettingsUpdated={(nextSettings) => {
          setBootstrap((prev) => ({ ...prev, settings: nextSettings }));
        }}
        onUserUpdated={(nextUser) => {
          setCurrentUser(nextUser);
        }}
      />
    );
  }

  return (
    <StudentWorkspace
      bootstrap={bootstrap}
      user={currentUser}
      initialSubmissions={studentSubmissions}
      initialAssessmentId={matchedAssessmentId}
      theme={theme}
      onToggleTheme={toggleTheme}
      onLogout={handleLogout}
    />
  );
}

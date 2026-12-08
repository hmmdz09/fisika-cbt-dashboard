import React, { useState } from 'react';
import { apiRequest } from '../../utils/api.js';

export function SettingsPanel({ settings, teacherUser, onSettingsUpdated, onUserUpdated }) {
  const [appName, setAppName] = useState(settings?.appName || 'FisikaCBT');
  const [schoolName, setSchoolName] = useState(settings?.schoolName || '');
  const [subjectLabel, setSubjectLabel] = useState(settings?.subjectLabel || '');
  const [classes, setClasses] = useState(settings?.classes || ['XI Fisika 1']);
  const [newClassInput, setNewClassInput] = useState('');

  const [readyThreshold, setReadyThreshold] = useState(settings?.readyThreshold ?? 75);
  const [partialThreshold, setPartialThreshold] = useState(settings?.partialThreshold ?? 50);
  const [layakMin, setLayakMin] = useState(settings?.kktpThresholds?.layak ?? 26);
  const [cakapMin, setCakapMin] = useState(settings?.kktpThresholds?.cakap ?? 51);
  const [mahirMin, setMahirMin] = useState(settings?.kktpThresholds?.mahir ?? 76);

  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState({ type: '', text: '' });

  const [displayName, setDisplayName] = useState(teacherUser?.displayName || 'Guru Fisika');
  const [username, setUsername] = useState(teacherUser?.username || 'guru');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingAccount, setSavingAccount] = useState(false);
  const [accountMsg, setAccountMsg] = useState({ type: '', text: '' });

  function addClassItem() {
    const clean = newClassInput.trim();
    if (!clean) return;
    if (!classes.includes(clean)) {
      setClasses((prev) => [...prev, clean]);
    }
    setNewClassInput('');
  }

  function removeClassItem(cls) {
    if (classes.length <= 1) {
      setSettingsMsg({ type: 'warning', text: 'Minimal harus tersedia satu pilihan kelas.' });
      return;
    }
    setClasses((prev) => prev.filter((c) => c !== cls));
  }

  async function handleSaveSettings(e) {
    e.preventDefault();
    setSettingsMsg({ type: '', text: '' });
    setSavingSettings(true);
    try {
      const res = await apiRequest('/api/teacher/settings', {
        method: 'PUT',
        body: {
          appName,
          schoolName,
          subjectLabel,
          classes,
          readyThreshold: Number(readyThreshold),
          partialThreshold: Number(partialThreshold),
          kktpThresholds: {
            layak: Number(layakMin),
            cakap: Number(cakapMin),
            mahir: Number(mahirMin),
          },
        },
      });
      onSettingsUpdated(res.settings);
      setSettingsMsg({
        type: 'success',
        text: 'Pengaturan identitas website, daftar kelas, dan ambang penskoran berhasil disimpan.',
      });
    } catch (err) {
      setSettingsMsg({ type: 'danger', text: err.message });
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSaveAccount(e) {
    e.preventDefault();
    setAccountMsg({ type: '', text: '' });
    setSavingAccount(true);
    try {
      const res = await apiRequest('/api/teacher/account', {
        method: 'PUT',
        body: {
          displayName,
          username,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        },
      });
      onUserUpdated(res.user);
      setCurrentPassword('');
      setNewPassword('');
      setAccountMsg({
        type: 'success',
        text: 'Profil akun pengelola guru berhasil diperbarui.',
      });
    } catch (err) {
      setAccountMsg({ type: 'danger', text: err.message });
    } finally {
      setSavingAccount(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <section className="panel-card" aria-label="Pengaturan website, kelas, dan batas penskoran">
        <div className="panel-header">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>Identitas Website, Daftar Kelas &amp; Ambang Nilai</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Ubah nama aplikasi, daftar kelas yang muncul pada login siswa, serta batas persentase
              konversi kategori kesiapan dan KKTP.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveSettings} className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {settingsMsg.text && (
            <div className={`alert-banner alert-${settingsMsg.type || 'info'}`} role="status">
              <span>{settingsMsg.text}</span>
            </div>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '14px',
            }}
          >
            <div className="field-group">
              <label className="field-label" htmlFor="set-app-name">
                Nama Aplikasi / Judul Website
              </label>
              <input
                id="set-app-name"
                type="text"
                className="input-control"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="set-school-name">
                Nama Sekolah / Instansi
              </label>
              <input
                id="set-school-name"
                type="text"
                className="input-control"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="set-subject-label">
                Label Mata Pelajaran &amp; Topik
              </label>
              <input
                id="set-subject-label"
                type="text"
                className="input-control"
                value={subjectLabel}
                onChange={(e) => setSubjectLabel(e.target.value)}
                required
              />
            </div>
          </div>

          <div
            style={{
              padding: '14px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Daftar Kelas Aktif</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {classes.map((cls) => (
                <span
                  key={cls}
                  className="badge badge-info"
                  style={{ padding: '6px 10px', fontSize: '0.85rem', gap: '8px' }}
                >
                  <span>{cls}</span>
                  <button
                    type="button"
                    aria-label={`Hapus kelas ${cls}`}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'inherit',
                      fontWeight: 700,
                      padding: '0 4px',
                    }}
                    onClick={() => removeClassItem(cls)}
                  >
                    x
                  </button>
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', maxWidth: '420px' }}>
              <label htmlFor="new-class-input" className="sr-only">
                Nama kelas baru
              </label>
              <input
                id="new-class-input"
                type="text"
                className="input-control"
                style={{ flex: '1 1 200px' }}
                placeholder="Tambah kelas baru (contoh: XII IPA 2)"
                value={newClassInput}
                onChange={(e) => setNewClassInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addClassItem();
                  }
                }}
              />
              <button type="button" className="btn btn-secondary" onClick={addClassItem}>
                Tambah Kelas
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '12px',
            }}
          >
            <div className="field-group">
              <label className="field-label" htmlFor="set-ready-min">
                Batas Diagnostik "Siap" (%)
              </label>
              <input
                id="set-ready-min"
                type="number"
                min="1"
                max="100"
                className="input-control mono"
                value={readyThreshold}
                onChange={(e) => setReadyThreshold(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="set-partial-min">
                Batas "Sebagian Siap" (%)
              </label>
              <input
                id="set-partial-min"
                type="number"
                min="1"
                max="99"
                className="input-control mono"
                value={partialThreshold}
                onChange={(e) => setPartialThreshold(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="set-kktp-layak">
                Batas KKTP "Layak" (%)
              </label>
              <input
                id="set-kktp-layak"
                type="number"
                min="1"
                max="99"
                className="input-control mono"
                value={layakMin}
                onChange={(e) => setLayakMin(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="set-kktp-cakap">
                Batas KKTP "Cakap" (%)
              </label>
              <input
                id="set-kktp-cakap"
                type="number"
                min="1"
                max="99"
                className="input-control mono"
                value={cakapMin}
                onChange={(e) => setCakapMin(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="set-kktp-mahir">
                Batas KKTP "Mahir" (%)
              </label>
              <input
                id="set-kktp-mahir"
                type="number"
                min="1"
                max="100"
                className="input-control mono"
                value={mahirMin}
                onChange={(e) => setMahirMin(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="btn btn-primary" disabled={savingSettings}>
              {savingSettings ? 'Menyimpan Pengaturan...' : 'Simpan Pengaturan Website'}
            </button>
          </div>
        </form>
      </section>

      <section className="panel-card" aria-label="Pengaturan akun dan keamanan guru">
        <div className="panel-header">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>Profil &amp; Keamanan Akun Guru</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Perbarui nama tampilan, username, atau ganti kata sandi pengelola dashboard.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveAccount} className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {accountMsg.text && (
            <div className={`alert-banner alert-${accountMsg.type || 'info'}`} role="status">
              <span>{accountMsg.text}</span>
            </div>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '14px',
            }}
          >
            <div className="field-group">
              <label className="field-label" htmlFor="acc-display-name">
                Nama Tampilan Guru
              </label>
              <input
                id="acc-display-name"
                type="text"
                className="input-control"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="acc-username">
                Username Login
              </label>
              <input
                id="acc-username"
                type="text"
                className="input-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '14px',
            }}
          >
            <div className="field-group">
              <label className="field-label" htmlFor="acc-curr-pass">
                Kata Sandi Saat Ini (isi jika ingin mengganti sandi)
              </label>
              <input
                id="acc-curr-pass"
                type="password"
                className="input-control"
                placeholder="Kata sandi lama"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="acc-new-pass">
                Kata Sandi Baru (minimal 6 karakter)
              </label>
              <input
                id="acc-new-pass"
                type="password"
                className="input-control"
                placeholder="Kosongkan jika tidak diganti"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="btn btn-primary" disabled={savingAccount}>
              {savingAccount ? 'Menyimpan Akun...' : 'Perbarui Akun Guru'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

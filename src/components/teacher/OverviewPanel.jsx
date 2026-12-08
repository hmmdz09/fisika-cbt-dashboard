import React, { useState } from 'react';
import {
  apiRequest,
  toneToBadgeClass,
  categoryToTone,
  formatDateTime,
  getInitials,
} from '../../utils/api.js';
import {
  DashboardGridIcon,
  ScoreTableIcon,
  AnalyticsBarIcon,
  QuestionBankIcon,
  TimerClockIcon,
} from '../Icons.jsx';

function generateRandomToken() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function OverviewPanel({
  overview,
  onRefresh,
  onOpenQuestionsFor,
  onViewSubmissionId,
  onNavigateTab,
}) {
  const [editingPkg, setEditingPkg] = useState(null);
  const [savingId, setSavingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const stats = overview?.stats || {
    totalSubmissions: 0,
    uniqueStudents: 0,
    avgDiagnostik: null,
    avgSumatif: null,
    activeAssessments: 0,
    totalAssessments: 0,
  };
  const assessments = overview?.assessments || [];
  const recentSubmissions = overview?.recentSubmissions || [];
  const classicalAlerts = (overview?.analytics?.prerequisiteByTp || []).filter(
    (tp) => tp.needsClassicalReview
  );

  async function quickUpdateAssessment(pkg, patch) {
    setSavingId(pkg.id);
    setFeedback({ type: '', text: '' });
    try {
      await apiRequest(`/api/teacher/assessments/${pkg.id}`, {
        method: 'PUT',
        body: patch,
      });
      await onRefresh();
      setFeedback({
        type: 'success',
        text: `Pengaturan "${pkg.title}" berhasil diperbarui.`,
      });
      setEditingPkg(null);
    } catch (err) {
      setFeedback({ type: 'danger', text: err.message });
    } finally {
      setSavingId(null);
    }
  }

  async function copyToken(pkg) {
    try {
      await navigator.clipboard.writeText(pkg.tokenCode);
      setCopiedId(pkg.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setFeedback({
        type: 'info',
        text: `Token ${pkg.title}: ${pkg.tokenCode}`,
      });
    }
  }

  return (
    <div>
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-card-head">
            <span className="metric-card-title">Paket Ujian Aktif</span>
            <span className="metric-icon-box">
              <DashboardGridIcon />
            </span>
          </div>
          <div className="metric-value mono">
            {stats.activeAssessments} / {stats.totalAssessments}
          </div>
          <div className="metric-foot">Paket siap diakses dengan token</div>
        </div>

        <div className="metric-card">
          <div className="metric-card-head">
            <span className="metric-card-title">Pengumpulan Jawaban</span>
            <span className="metric-icon-box">
              <ScoreTableIcon />
            </span>
          </div>
          <div className="metric-value mono">{stats.totalSubmissions}</div>
          <div className="metric-foot">
            Dari <span className="mono">{stats.uniqueStudents}</span> siswa terdaftar mengerjakan
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card-head">
            <span className="metric-card-title">Rata-rata Diagnostik Kognitif</span>
            <span className="metric-icon-box">
              <AnalyticsBarIcon />
            </span>
          </div>
          <div className="metric-value mono">
            {stats.avgDiagnostik !== null ? stats.avgDiagnostik : 'Belum ada'}
          </div>
          <div className="metric-foot">
            {stats.avgDiagnostik !== null
              ? `${overview.analytics.counts.diagnostikKognitif} pengerjaan kognitif`
              : 'Menunggu pengumpulan siswa'}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card-head">
            <span className="metric-card-title">Rata-rata Asesmen Sumatif</span>
            <span className="metric-icon-box">
              <QuestionBankIcon />
            </span>
          </div>
          <div className="metric-value mono">
            {stats.avgSumatif !== null ? stats.avgSumatif : 'Belum ada'}
          </div>
          <div className="metric-foot">
            {stats.avgSumatif !== null
              ? `${overview.analytics.counts.sumatif} pengerjaan sumatif`
              : 'Menunggu pengumpulan siswa'}
          </div>
        </div>
      </div>

      {feedback.text && (
        <div
          className={`alert-banner alert-${feedback.type || 'info'}`}
          role="status"
          style={{ marginBottom: '18px' }}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            style={{ minHeight: '34px', padding: '4px 10px' }}
            onClick={() => setFeedback({ type: '', text: '' })}
          >
            Tutup
          </button>
        </div>
      )}

      {classicalAlerts.length > 0 && (
        <div
          className="alert-banner alert-warning"
          style={{ marginBottom: '20px', alignItems: 'center', flexWrap: 'wrap' }}
        >
          <div>
            <strong>Rekomendasi Tindak Lanjut Klasikal (&lt; 60%):</strong> Penguasaan prasyarat pada{' '}
            <strong>{classicalAlerts.map((t) => `${t.tpCode} (${t.masteryPct}%)`).join(', ')}</strong>{' '}
            masih di bawah 60%. Disarankan melakukan apersepsi atau mini-lesson klasikal sebelum
            materi inti.
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={() => onNavigateTab('analytics')}
          >
            Lihat Analisis Detail
          </button>
        </div>
      )}

      <section className="panel-card" style={{ marginBottom: '24px' }} aria-label="Kontrol paket asesmen dan token">
        <div className="panel-header">
          <div>
            <h2 style={{ fontSize: '1.08rem' }}>Kontrol Paket Asesmen &amp; Kode Token</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Bagikan kode token kepada siswa untuk membuka akses pengerjaan, atau sesuaikan durasi
              dan visibilitas pembahasan.
            </p>
          </div>
        </div>

        <div
          className="panel-body"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '16px',
          }}
        >
          {assessments.map((pkg) => {
            const isEditing = editingPkg?.id === pkg.id;
            return (
              <article
                key={pkg.id}
                style={{
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '16px',
                  backgroundColor: 'var(--bg-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                    <span className={pkg.isActive ? 'badge badge-success' : 'badge badge-danger'}>
                      {pkg.isActive ? 'Status: Dibuka' : 'Status: Ditutup'}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }} className="mono">
                      {pkg.submissionCount} pengumpulan
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem' }}>{pkg.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{pkg.subtitle}</p>

                  <div
                    style={{
                      marginTop: '4px',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-control)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        TOKEN UJIAN
                      </div>
                      <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '0.06em' }}>
                        {pkg.tokenCode}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-compact"
                      onClick={() => copyToken(pkg)}
                    >
                      {copiedId === pkg.id ? 'Tersalin' : 'Salin Token'}
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '14px',
                      flexWrap: 'wrap',
                      fontSize: '0.82rem',
                      color: 'var(--text-secondary)',
                      marginTop: '4px',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <QuestionBankIcon size={15} />
                      <span className="mono">{pkg.questionCount}</span> butir
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <TimerClockIcon size={15} />
                      <span className="mono">{pkg.durationMinutes}</span> menit
                    </span>
                    <span>
                      Pembahasan siswa: <strong>{pkg.showExplanation ? 'Tampil' : 'Disembunyikan'}</strong>
                    </span>
                  </div>

                  {isEditing && (
                    <div
                      style={{
                        marginTop: '8px',
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      <div className="field-group">
                        <label className="field-label" htmlFor={`edit-token-${pkg.id}`}>
                          Kode Token Baru
                        </label>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input
                            id={`edit-token-${pkg.id}`}
                            type="text"
                            className="input-control mono"
                            value={editingPkg.tokenCode}
                            onChange={(e) =>
                              setEditingPkg((prev) => ({
                                ...prev,
                                tokenCode: e.target.value.toUpperCase(),
                              }))
                            }
                          />
                          <button
                            type="button"
                            className="btn btn-secondary btn-compact"
                            onClick={() =>
                              setEditingPkg((prev) => ({
                                ...prev,
                                tokenCode: generateRandomToken(),
                              }))
                            }
                          >
                            Acak
                          </button>
                        </div>
                      </div>

                      <div className="field-group">
                        <label className="field-label" htmlFor={`edit-dur-${pkg.id}`}>
                          Durasi Pengerjaan (Menit)
                        </label>
                        <input
                          id={`edit-dur-${pkg.id}`}
                          type="number"
                          min="1"
                          max="240"
                          className="input-control mono"
                          value={editingPkg.durationMinutes}
                          onChange={(e) =>
                            setEditingPkg((prev) => ({
                              ...prev,
                              durationMinutes: Number(e.target.value),
                            }))
                          }
                        />
                      </div>

                      <label
                        className="clickable-option"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem' }}
                      >
                        <input
                          type="checkbox"
                          checked={editingPkg.showExplanation}
                          onChange={(e) =>
                            setEditingPkg((prev) => ({
                              ...prev,
                              showExplanation: e.target.checked,
                            }))
                          }
                        />
                        <span>Tampilkan kunci jawaban &amp; pembahasan setelah siswa selesai</span>
                      </label>

                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-compact"
                          onClick={() => setEditingPkg(null)}
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary btn-compact"
                          disabled={savingId === pkg.id}
                          onClick={() =>
                            quickUpdateAssessment(pkg, {
                              tokenCode: editingPkg.tokenCode,
                              durationMinutes: editingPkg.durationMinutes,
                              showExplanation: editingPkg.showExplanation,
                            })
                          }
                        >
                          Simpan
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`btn btn-compact ${pkg.isActive ? 'btn-secondary' : 'btn-primary'}`}
                    disabled={savingId === pkg.id}
                    onClick={() =>
                      quickUpdateAssessment(pkg, { isActive: !pkg.isActive })
                    }
                  >
                    {pkg.isActive ? 'Tutup Ujian' : 'Buka Ujian'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-compact"
                    onClick={() =>
                      setEditingPkg(
                        isEditing
                          ? null
                          : {
                              id: pkg.id,
                              tokenCode: pkg.tokenCode,
                              durationMinutes: pkg.durationMinutes,
                              showExplanation: pkg.showExplanation,
                            }
                      )
                    }
                  >
                    Atur Token &amp; Waktu
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-compact"
                    onClick={() => onOpenQuestionsFor(pkg.id)}
                  >
                    Kelola Soal
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="panel-card" aria-label="Pengumpulan jawaban terbaru">
        <div className="panel-header">
          <h2 style={{ fontSize: '1.08rem' }}>Pengumpulan Nilai Siswa Terbaru</h2>
          {recentSubmissions.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={() => onNavigateTab('scores')}
            >
              Lihat Semua Nilai
            </button>
          )}
        </div>

        {recentSubmissions.length === 0 ? (
          <div className="panel-body">
            <div className="state-box">
              <h3 style={{ fontSize: '1rem' }}>Belum Ada Siswa yang Mengumpulkan Jawaban</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '520px' }}>
                Salin salah satu Token Ujian di atas (misal <code className="mono">DIAGKOG</code>,{' '}
                <code className="mono">DIAGNON</code>, atau <code className="mono">SUMATIF</code>)
                dan bagikan ke siswa. Setiap jawaban yang dikumpulkan langsung muncul di tabel ini
                beserta analisis nilainya.
              </p>
            </div>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Nama Siswa</th>
                  <th scope="col">Kelas / NIS</th>
                  <th scope="col">Paket Asesmen</th>
                  <th scope="col">Nilai</th>
                  <th scope="col">Kategori / KKTP</th>
                  <th scope="col">Waktu</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                {recentSubmissions.map((sub) => (
                  <tr key={sub.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="avatar-initials" aria-hidden="true">
                          {getInitials(sub.studentName)}
                        </span>
                        <span style={{ fontWeight: 600 }}>{sub.studentName}</span>
                      </div>
                    </td>
                    <td>
                      <div>{sub.studentClass}</div>
                      <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {sub.studentNis}
                      </div>
                    </td>
                    <td>{sub.assessmentTitle}</td>
                    <td className="mono" style={{ fontWeight: 700 }}>
                      {sub.assessmentType === 'diagnostik_non_kognitif'
                        ? `${sub.score} / ${sub.maxScore}`
                        : sub.percentage}
                      {sub.nonCognitiveSummary && (
                        <div style={{ fontSize: '0.76rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                          Non-Kog: {sub.nonCognitiveSummary.score}/{sub.nonCognitiveSummary.maxScore}
                        </div>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                        <span className={toneToBadgeClass(categoryToTone(sub.category))}>
                          {sub.category}
                        </span>
                        {sub.nonCognitiveSummary && (
                          <span className={toneToBadgeClass(categoryToTone(sub.nonCognitiveSummary.category))}>
                            Non-Kog: {sub.nonCognitiveSummary.category}
                          </span>
                        )}
                      </div>
                    </td>
                    <td>{formatDateTime(sub.submittedAt)}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-secondary btn-compact"
                        onClick={() => onViewSubmissionId(sub.id)}
                      >
                        Rincian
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
  );
}

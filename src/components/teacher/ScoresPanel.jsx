import React, { useState, useEffect, useCallback } from 'react';
import {
  apiRequest,
  toneToBadgeClass,
  categoryToTone,
  formatDateTime,
  formatDuration,
  getInitials,
} from '../../utils/api.js';

export function ScoresPanel({
  assessments = [],
  classes = [],
  onViewSubmissionId,
  onDataChanged,
}) {
  const [filterAssessment, setFilterAssessment] = useState('all');
  const [filterClass, setFilterClass] = useState('all');
  const [searchText, setSearchText] = useState('');

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const qs = new URLSearchParams({
        assessmentId: filterAssessment,
        className: filterClass,
        search: searchText,
      });
      const res = await apiRequest(`/api/teacher/submissions?${qs.toString()}`);
      setSubmissions(res.submissions || []);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }, [filterAssessment, filterClass, searchText]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  useEffect(() => {
    if (!deleteTarget) return undefined;
    function onKey(e) {
      if (e.key === 'Escape' && !deleting) setDeleteTarget(null);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deleteTarget, deleting]);

  async function confirmDeleteSubmission() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiRequest(`/api/teacher/submissions/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      setDeleteTarget(null);
      await fetchSubmissions();
      if (onDataChanged) await onDataChanged();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setDeleting(false);
    }
  }

  function exportToCsv() {
    if (submissions.length === 0) return;
    const headers = [
      'Nama Siswa',
      'NIS',
      'Kelas',
      'Paket Asesmen',
      'Nilai Kognitif / Sumatif',
      'Kategori / KKTP',
      'Skor Non-Kognitif',
      'Profil Non-Kognitif',
      'Durasi (Detik)',
      'Waktu Pengumpulan',
    ];
    const escapeCell = (val) => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const lines = [
      headers.map(escapeCell).join(','),
      ...submissions.map((s) =>
        [
          s.studentName,
          s.studentNis,
          s.studentClass,
          s.assessmentTitle,
          s.assessmentType === 'diagnostik_non_kognitif' ? `${s.score}/${s.maxScore}` : s.percentage,
          s.category,
          s.nonCognitiveSummary
            ? `${s.nonCognitiveSummary.score}/${s.nonCognitiveSummary.maxScore}`
            : '-',
          s.nonCognitiveSummary ? s.nonCognitiveSummary.category : '-',
          s.durationSeconds,
          s.submittedAt,
        ]
          .map(escapeCell)
          .join(',')
      ),
    ];

    const csvContent = `\uFEFF${lines.join('\r\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-nilai-fisika-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <section className="panel-card" aria-label="Rekap nilai seluruh siswa">
      <div className="panel-header">
        <div>
          <h2 style={{ fontSize: '1.1rem' }}>Daftar Nilai &amp; Hasil Pengerjaan Siswa</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Filter berdasarkan paket ujian atau kelas, buka rincian lembar jawaban siswa, atau
            unduh rekap nilai dalam format CSV.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-compact"
          disabled={submissions.length === 0}
          onClick={exportToCsv}
        >
          Unduh Rekap CSV ({submissions.length})
        </button>
      </div>

      <div
        className="panel-body"
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
        }}
      >
        <div className="field-group">
          <label className="field-label" htmlFor="filter-assessment-select">
            Paket Asesmen
          </label>
          <select
            id="filter-assessment-select"
            className="select-control"
            value={filterAssessment}
            onChange={(e) => setFilterAssessment(e.target.value)}
          >
            <option value="all">Semua Paket Asesmen</option>
            {assessments.map((a) => (
              <option key={a.id} value={String(a.id)}>
                {a.title}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="filter-class-select">
            Kelas
          </label>
          <select
            id="filter-class-select"
            className="select-control"
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
          >
            <option value="all">Semua Kelas</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="filter-student-search">
            Cari Nama atau NIS Siswa
          </label>
          <input
            id="filter-student-search"
            type="search"
            className="input-control"
            placeholder="Ketik nama atau NIS..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
      </div>

      {errorMsg && (
        <div className="panel-body">
          <div className="alert-banner alert-danger" role="alert">
            <span>{errorMsg}</span>
            <button type="button" className="btn btn-secondary btn-compact" onClick={fetchSubmissions}>
              Muat Ulang
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="panel-body">
          <div className="state-box" role="status">
            <p>Memuat daftar nilai siswa...</p>
          </div>
        </div>
      ) : submissions.length === 0 ? (
        <div className="panel-body">
          <div className="state-box">
            <h3 style={{ fontSize: '1rem' }}>Tidak Ada Data Nilai yang Cocok</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {filterAssessment !== 'all' || filterClass !== 'all' || searchText
                ? 'Ubah filter paket ujian, kelas, atau kata kunci pencarian untuk menampilkan seluruh data.'
                : 'Belum ada siswa yang mengumpulkan asesmen. Bagikan token ujian dari tab Ringkasan agar siswa mulai mengerjakan.'}
            </p>
            {(filterAssessment !== 'all' || filterClass !== 'all' || searchText) && (
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                onClick={() => {
                  setFilterAssessment('all');
                  setFilterClass('all');
                  setSearchText('');
                }}
              >
                Reset Filter Pencarian
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Siswa</th>
                <th scope="col">Kelas / NIS</th>
                <th scope="col">Paket Asesmen</th>
                <th scope="col">Nilai</th>
                <th scope="col">Kategori / KKTP</th>
                <th scope="col">Durasi</th>
                <th scope="col">Waktu Kumpul</th>
                <th scope="col">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((sub) => (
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
                  <td className="mono">{formatDuration(sub.durationSeconds)}</td>
                  <td>{formatDateTime(sub.submittedAt)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-compact"
                        onClick={() => onViewSubmissionId(sub.id)}
                      >
                        Detail Jawaban
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-compact"
                        onClick={() => setDeleteTarget(sub)}
                      >
                        Reset
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {deleteTarget && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-sub-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleting) setDeleteTarget(null);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <h3 id="reset-sub-title" style={{ fontSize: '1.08rem' }}>
                Reset Pengerjaan Siswa?
              </h3>
            </div>
            <div className="modal-body">
              <p>
                Data pengerjaan <strong>{deleteTarget.studentName}</strong> ({deleteTarget.studentClass})
                pada <strong>{deleteTarget.assessmentTitle}</strong> akan dihapus permanen agar
                siswa tersebut dapat mengerjakan ulang.
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={deleting}
                onClick={confirmDeleteSubmission}
              >
                {deleting ? 'Menghapus...' : 'Ya, Hapus & Izinkan Ulang'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

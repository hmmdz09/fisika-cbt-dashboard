import React, { useEffect, useRef } from 'react';
import {
  toneToBadgeClass,
  categoryToTone,
  formatDuration,
  formatDateTime,
} from '../utils/api.js';
import { runSafeGsap } from '../utils/motion.js';
import { CheckMarkIcon, AlertTriangleIcon } from './Icons.jsx';
import { QuestionMedia } from './QuestionMedia.jsx';

export function ResultReport({ submission, isTeacherView = false }) {
  const reportRef = useRef(null);

  useEffect(() => {
    if (!submission?.id) return undefined;
    return runSafeGsap(reportRef, (gsap) => {
      gsap.from('.gsap-report-section', {
        y: 12,
        opacity: 0,
        duration: 0.34,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });
  }, [submission?.id]);

  if (!submission || !submission.result) return null;

  const { result } = submission;
  const isNonCog = submission.assessmentType === 'diagnostik_non_kognitif';
  const tone = result.categoryTone || categoryToTone(submission.category);
  const canSeeSolutions = isTeacherView || submission.showExplanation;

  return (
    <div ref={reportRef} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section className="panel-card gsap-report-section" aria-label="Ringkasan hasil asesmen">
        <div className="panel-header">
          <div>
            <span className="badge badge-info mono" style={{ marginBottom: '6px' }}>
              {submission.assessmentTitle}
            </span>
            <h2 style={{ fontSize: '1.25rem' }}>
              {submission.studentName} ({submission.studentClass} / NIS: {submission.studentNis})
            </h2>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
            <div>Dikumpulkan: {formatDateTime(submission.submittedAt)}</div>
            <div>Durasi pengerjaan: {formatDuration(submission.durationSeconds)}</div>
          </div>
        </div>

        <div
          className="panel-body"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          <div
            style={{
              padding: '16px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {isNonCog ? 'Total Skor Penilaian Diri (Rentang 4-16)' : 'Nilai Akhir (Skala 0-100)'}
            </div>
            <div className="mono" style={{ fontSize: '2.1rem', fontWeight: 700, marginTop: '4px' }}>
              {isNonCog ? `${submission.score} / ${submission.maxScore}` : submission.percentage}
            </div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {isNonCog
                ? 'Dihitung dari pernyataan 1 sampai 4 (pertanyaan 5 direkap terpisah)'
                : `Jawaban benar: ${result.correctCount} dari ${result.totalCount} soal`}
            </div>
          </div>

          <div
            style={{
              padding: '16px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {isNonCog
                ? 'Profil Kesiapan Non-Kognitif'
                : submission.assessmentType === 'diagnostik_kognitif'
                  ? 'Kategori Kesiapan Prasyarat'
                  : 'Kategori Capaian KKTP Keseluruhan'}
            </div>
            <div>
              <span className={toneToBadgeClass(tone)} style={{ fontSize: '0.95rem', padding: '5px 12px' }}>
                {tone === 'success' ? <CheckMarkIcon /> : <AlertTriangleIcon />}
                {submission.category}
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{result.meaning}</p>
          </div>

          <div
            style={{
              padding: '16px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Rekomendasi Tindak Lanjut
            </div>
            <p style={{ fontSize: '0.875rem', marginTop: '6px' }}>{result.followUp}</p>
            {Array.isArray(result.specificNotes) && result.specificNotes.length > 0 && (
              <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '0.84rem' }}>
                {result.specificNotes.map((note, idx) => (
                  <li key={idx} style={{ marginBottom: '4px' }}>
                    {note}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {isNonCog && Array.isArray(result.aspectScores) && (
        <section className="panel-card" aria-label="Rincian aspek non-kognitif">
          <div className="panel-header">
            <h3 style={{ fontSize: '1.05rem' }}>Profil per Aspek &amp; Kebutuhan Dukungan Belajar</h3>
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Aspek</th>
                    <th scope="col">Respons Siswa</th>
                    <th scope="col">Skor (1-4)</th>
                  </tr>
                </thead>
                <tbody>
                  {result.aspectScores.map((asp) => (
                    <tr key={asp.questionId}>
                      <td style={{ fontWeight: 600 }}>{asp.aspect}</td>
                      <td>{asp.choiceLabel}</td>
                      <td className="mono">{asp.score} / 4</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '8px' }}>
                Dukungan belajar yang dipilih (Pertanyaan 5):
              </div>
              {Array.isArray(result.supportSelections) && result.supportSelections.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {result.supportSelections.map((s) => (
                    <span key={s.key} className="badge badge-info">
                      {s.label}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  Tidak ada pilihan dukungan belajar yang dicentang.
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {!isNonCog && Array.isArray(result.tpBreakdown) && result.tpBreakdown.length > 0 && (
        <section className="panel-card" aria-label="Capaian per tujuan pembelajaran">
          <div className="panel-header">
            <h3 style={{ fontSize: '1.05rem' }}>
              {submission.assessmentType === 'sumatif'
                ? 'Pemetaan Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) per TP'
                : 'Penguasaan Materi Prasyarat per Tujuan Pembelajaran (TP)'}
            </h3>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Kode TP</th>
                  <th scope="col">Lingkup Materi</th>
                  <th scope="col">Benar</th>
                  <th scope="col">Persentase</th>
                  <th scope="col">Level KKTP / Status</th>
                  {submission.assessmentType === 'sumatif' && (
                    <th scope="col">Deskripsi Capaian</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {result.tpBreakdown.map((tp) => (
                  <tr key={tp.tpCode}>
                    <td>
                      <span className="badge badge-info mono">{tp.tpCode}</span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{tp.scope}</td>
                    <td className="mono">
                      {tp.correct} / {tp.total}
                    </td>
                    <td style={{ minWidth: '140px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="mono" style={{ fontWeight: 600, minWidth: '46px' }}>
                          {tp.percentage}%
                        </span>
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${Math.min(100, tp.percentage)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={toneToBadgeClass(tp.kktpTone)}>
                        {submission.assessmentType === 'sumatif'
                          ? `${tp.kktpLabel} (${tp.kktpLevel})`
                          : tp.percentage >= 75
                            ? 'Dikuasai'
                            : tp.percentage >= 50
                              ? 'Perlu Penguatan'
                              : 'Perlu Pendampingan'}
                      </span>
                    </td>
                    {submission.assessmentType === 'sumatif' && (
                      <td style={{ fontSize: '0.84rem', maxWidth: '340px' }}>
                        {tp.kktpDescription}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {Array.isArray(result.misconceptions) && result.misconceptions.length > 0 && (
        <section className="panel-card" aria-label="Indikasi miskonsepsi yang terdeteksi">
          <div className="panel-header">
            <h3 style={{ fontSize: '1.05rem' }}>
              Indikasi Miskonsepsi Prasyarat ({result.misconceptions.length} temuan)
            </h3>
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {result.misconceptions.map((mc) => (
              <div
                key={`${mc.questionId}_${mc.selectedKey}`}
                className="alert-banner alert-warning"
                style={{ flexDirection: 'column', gap: '4px' }}
              >
                <div style={{ fontWeight: 700 }}>
                  Soal #{mc.orderIndex} ({mc.tpCode} - {mc.iktpCode}) | Memilih opsi {mc.selectedKey}
                  {canSeeSolutions ? ` (Kunci: ${mc.correctKey})` : ''}
                </div>
                <div>{mc.note}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {!isNonCog && Array.isArray(result.itemReviews) && result.itemReviews.length > 0 && (
        <section className="panel-card" aria-label="Rincian jawaban per butir soal">
          <div className="panel-header">
            <h3 style={{ fontSize: '1.05rem' }}>Rincian Jawaban per Butir Soal</h3>
            {!canSeeSolutions && (
              <span className="badge badge-info">
                Kunci &amp; pembahasan disembunyikan oleh pengaturan guru
              </span>
            )}
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {result.itemReviews.map((item) => (
              <article
                key={item.questionId}
                style={{
                  padding: '14px 16px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="mono" style={{ fontWeight: 700 }}>
                      Soal #{item.orderIndex}
                    </span>
                    <span className="badge badge-info mono">{item.tpCode}</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                      {item.iktpCode}
                    </span>
                  </div>
                  <span className={item.isCorrect ? 'badge badge-success' : 'badge badge-danger'}>
                    {item.isCorrect ? (
                      <>
                        <CheckMarkIcon /> Benar (+1)
                      </>
                    ) : (
                      <>
                        <AlertTriangleIcon /> {item.selectedKey ? 'Belum Tepat (0)' : 'Tidak Dijawab (0)'}
                      </>
                    )}
                  </span>
                </div>

                <p style={{ whiteSpace: 'pre-line', fontSize: '0.925rem' }}>{item.prompt}</p>
                <QuestionMedia tableData={item.tableData} images={item.images} />

                <div style={{ fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div>
                    <strong>Jawaban dipilih:</strong>{' '}
                    {item.selectedKey ? (
                      <span>
                        <span className="mono">{item.selectedKey}</span>
                        {item.selectedText ? `. ${item.selectedText}` : ''}
                      </span>
                    ) : (
                      <span>Tidak memilih jawaban</span>
                    )}
                  </div>

                  {canSeeSolutions && item.correctKey && (
                    <div>
                      <strong>Kunci jawaban:</strong>{' '}
                      <span className="mono">{item.correctKey}</span>
                      {item.correctText ? `. ${item.correctText}` : ''}
                    </div>
                  )}

                  {item.misconceptionNote && (
                    <div style={{ color: 'var(--tone-warning-fg)' }}>
                      <strong>Catatan konsep:</strong> {item.misconceptionNote}
                    </div>
                  )}

                  {canSeeSolutions && item.explanation && (
                    <div
                      style={{
                        marginTop: '6px',
                        padding: '10px 12px',
                        borderRadius: '6px',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <strong>Pembahasan:</strong> {item.explanation}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

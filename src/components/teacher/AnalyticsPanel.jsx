import React, { useState } from 'react';

export function AnalyticsPanel({ analytics, curriculum }) {
  const [subTab, setSubTab] = useState('sumatif');

  const counts = analytics?.counts || {
    diagnostikKognitif: 0,
    diagnostikNonKognitif: 0,
    sumatif: 0,
  };
  const sumatifByTp = analytics?.sumatifByTp || [];
  const prerequisiteByTp = analytics?.prerequisiteByTp || [];
  const readinessDistribution = analytics?.readinessDistribution || {};
  const topMisconceptions = analytics?.topMisconceptions || [];
  const nonCognitive = analytics?.nonCognitive || {
    profileDistribution: {},
    aspectAverages: [],
    supportFrequency: [],
  };

  return (
    <div>
      <div className="subtabs" role="tablist" aria-label="Pilih kategori analisis pedagogis">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'sumatif'}
          className={`subtab-btn ${subTab === 'sumatif' ? 'is-active' : ''}`}
          onClick={() => setSubTab('sumatif')}
        >
          Capaian KKTP Sumatif ({counts.sumatif})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'diagnostik'}
          className={`subtab-btn ${subTab === 'diagnostik' ? 'is-active' : ''}`}
          onClick={() => setSubTab('diagnostik')}
        >
          Diagnostik Kognitif &amp; Miskonsepsi ({counts.diagnostikKognitif})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'nonkognitif'}
          className={`subtab-btn ${subTab === 'nonkognitif' ? 'is-active' : ''}`}
          onClick={() => setSubTab('nonkognitif')}
        >
          Profil Non-Kognitif &amp; Dukungan ({counts.diagnostikNonKognitif})
        </button>
      </div>

      {subTab === 'sumatif' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section className="panel-card" aria-label="Sebaran KKTP per Tujuan Pembelajaran">
            <div className="panel-header">
              <div>
                <h2 style={{ fontSize: '1.08rem' }}>
                  Sebaran Level KKTP per Tujuan Pembelajaran (TP 1 s.d. TP 8)
                </h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Menampilkan rata-rata ketuntasan kelas dan jumlah siswa pada tiap jenjang KKTP
                  (Belum Berkembang, Layak, Cakap, Mahir).
                </p>
              </div>
            </div>

            {counts.sumatif === 0 ? (
              <div className="panel-body">
                <div className="state-box">
                  <h3 style={{ fontSize: '1rem' }}>Belum Ada Data Asesmen Sumatif</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Setelah siswa mengerjakan Asesmen Sumatif, sebaran level KKTP untuk seluruh 8
                    Tujuan Pembelajaran akan dihitung otomatis di tabel ini.
                  </p>
                </div>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Kode TP</th>
                      <th scope="col">Lingkup Materi &amp; Kompetensi</th>
                      <th scope="col">Rata-rata Kelas</th>
                      <th scope="col">Belum Berkembang (1)</th>
                      <th scope="col">Layak (2)</th>
                      <th scope="col">Cakap (3)</th>
                      <th scope="col">Mahir (4)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sumatifByTp.map((tp) => (
                      <tr key={tp.tpCode}>
                        <td>
                          <span className="badge badge-info mono">{tp.tpCode}</span>
                        </td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{tp.scope}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {tp.competency}
                          </div>
                        </td>
                        <td style={{ minWidth: '150px' }}>
                          {tp.averagePct !== null ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span className="mono" style={{ fontWeight: 700, minWidth: '48px' }}>
                                {tp.averagePct}%
                              </span>
                              <div className="progress-track">
                                <div
                                  className="progress-fill"
                                  style={{ width: `${Math.min(100, tp.averagePct)}%` }}
                                />
                              </div>
                            </div>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="mono">
                          <span className="badge badge-danger">{tp.levels[1] || 0} siswa</span>
                        </td>
                        <td className="mono">
                          <span className="badge badge-warning">{tp.levels[2] || 0} siswa</span>
                        </td>
                        <td className="mono">
                          <span className="badge badge-info">{tp.levels[3] || 0} siswa</span>
                        </td>
                        <td className="mono">
                          <span className="badge badge-success">{tp.levels[4] || 0} siswa</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="panel-card" aria-label="Matriks rubrik KKTP referensi kurikulum">
            <div className="panel-header">
              <h2 style={{ fontSize: '1.05rem' }}>
                Referensi Rubrik Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)
              </h2>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">TP</th>
                    <th scope="col">Belum Berkembang (1)</th>
                    <th scope="col">Layak (2)</th>
                    <th scope="col">Cakap (3)</th>
                    <th scope="col">Mahir (4)</th>
                  </tr>
                </thead>
                <tbody>
                  {(curriculum?.tpList || []).map((tp) => (
                    <tr key={tp.code}>
                      <td>
                        <span className="badge badge-info mono">{tp.code}</span>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: '4px' }}>
                          {tp.scope}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.82rem' }}>{tp.kktp[1]}</td>
                      <td style={{ fontSize: '0.82rem' }}>{tp.kktp[2]}</td>
                      <td style={{ fontSize: '0.82rem' }}>{tp.kktp[3]}</td>
                      <td style={{ fontSize: '0.82rem' }}>{tp.kktp[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {subTab === 'diagnostik' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section className="panel-card" aria-label="Kelompok kesiapan belajar kognitif">
            <div className="panel-header">
              <h2 style={{ fontSize: '1.08rem' }}>
                Pengelompokan Kesiapan &amp; Tindak Lanjut Diagnostik Kognitif
              </h2>
            </div>
            <div
              className="panel-body"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '16px',
              }}
            >
              {(curriculum?.diagnostikKognitifRubric || []).map((rub) => (
                <div
                  key={rub.category}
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
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '8px',
                    }}
                  >
                    <span
                      className={`badge badge-${rub.tone}`}
                      style={{ fontSize: '0.88rem', padding: '4px 10px' }}
                    >
                      {rub.category} ({Math.round(rub.min)}-{Math.round(rub.max)})
                    </span>
                    <span className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {readinessDistribution[rub.category] || 0} siswa
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{rub.meaning}</p>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                    {rub.followUp}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="panel-card" aria-label="Penguasaan prasyarat per TP">
            <div className="panel-header">
              <div>
                <h2 style={{ fontSize: '1.08rem' }}>
                  Penguasaan Materi Prasyarat per TP (Deteksi Klasikal &lt; 60%)
                </h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Sesuai pedoman pengolahan: apabila suatu TP prasyarat dikuasai kurang dari 60%
                  murid, lakukan apersepsi atau mini-lesson klasikal di awal pembelajaran.
                </p>
              </div>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Kode TP</th>
                    <th scope="col">Lingkup Materi</th>
                    <th scope="col">Jawaban Benar</th>
                    <th scope="col">Penguasaan Kelas</th>
                    <th scope="col">Rekomendasi Klasikal</th>
                  </tr>
                </thead>
                <tbody>
                  {prerequisiteByTp.map((tp) => (
                    <tr key={tp.tpCode}>
                      <td>
                        <span className="badge badge-info mono">{tp.tpCode}</span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{tp.scope}</td>
                      <td className="mono">
                        {tp.correct} / {tp.total}
                      </td>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {tp.masteryPct !== null ? `${tp.masteryPct}%` : 'Belum ada data'}
                      </td>
                      <td>
                        {tp.masteryPct === null ? (
                          <span className="badge badge-info">Menunggu pengerjaan</span>
                        ) : tp.needsClassicalReview ? (
                          <span className="badge badge-danger">
                            Wajib Mini-Lesson Klasikal (&lt; 60%)
                          </span>
                        ) : (
                          <span className="badge badge-success">
                            Prasyarat Klasikal Memadai (&gt;= 60%)
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel-card" aria-label="Daftar miskonsepsi yang terdeteksi">
            <div className="panel-header">
              <div>
                <h2 style={{ fontSize: '1.08rem' }}>
                  Peta Indikasi Miskonsepsi Siswa Berdasarkan Pengecoh
                </h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Gunakan daftar ini untuk memilih pertanyaan pemantik, demonstrasi alat, atau
                  contoh penyangkal yang tepat di kelas.
                </p>
              </div>
            </div>

            {topMisconceptions.length === 0 ? (
              <div className="panel-body">
                <div className="state-box">
                  <h3 style={{ fontSize: '1rem' }}>Belum Ada Miskonsepsi yang Tercatat</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    {counts.diagnostikKognitif === 0
                      ? 'Belum ada siswa yang mengumpulkan Asesmen Diagnostik Kognitif.'
                      : 'Seluruh siswa menjawab benar tanpa memilih pengecoh bermiskonsepsi.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Butir Soal</th>
                      <th scope="col">Pengecoh Dipilih</th>
                      <th scope="col">Indikasi Miskonsepsi</th>
                      <th scope="col">Frekuensi</th>
                      <th scope="col">Siswa Terkait</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topMisconceptions.map((mc) => (
                      <tr key={`${mc.orderIndex}_${mc.selectedKey}`}>
                        <td>
                          <div className="mono" style={{ fontWeight: 700 }}>
                            No. {mc.orderIndex} ({mc.tpCode})
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {mc.iktpCode}
                          </div>
                        </td>
                        <td className="mono">
                          <span className="badge badge-warning">
                            Pilih {mc.selectedKey} (Kunci {mc.correctKey})
                          </span>
                        </td>
                        <td style={{ maxWidth: '360px' }}>{mc.note}</td>
                        <td className="mono" style={{ fontWeight: 700 }}>
                          {mc.count} siswa
                        </td>
                        <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          {mc.students.join(', ')}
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

      {subTab === 'nonkognitif' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section className="panel-card" aria-label="Sebaran profil non-kognitif">
            <div className="panel-header">
              <h2 style={{ fontSize: '1.08rem' }}>
                Sebaran Profil Kesiapan Non-Kognitif (Skor Pernyataan 1 s.d. 4)
              </h2>
            </div>
            <div
              className="panel-body"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '16px',
              }}
            >
              {(curriculum?.diagnostikNonKognitifRubric || []).map((rub) => (
                <div
                  key={rub.category}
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
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '8px',
                    }}
                  >
                    <span className={`badge badge-${rub.tone}`} style={{ fontSize: '0.88rem' }}>
                      {rub.category} (Skor {rub.min}-{rub.max})
                    </span>
                    <span className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {nonCognitive.profileDistribution[rub.category] || 0} siswa
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{rub.profile}</p>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                    {rub.followUp}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '20px',
            }}
          >
            <section className="panel-card" aria-label="Rata-rata tiap aspek non-kognitif">
              <div className="panel-header">
                <h3 style={{ fontSize: '1.02rem' }}>Rata-rata Skor per Aspek (Skala 1,00 - 4,00)</h3>
              </div>
              {nonCognitive.aspectAverages.length === 0 ? (
                <div className="panel-body">
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    Belum ada pengisian angket Diagnostik Non-Kognitif oleh siswa.
                  </p>
                </div>
              ) : (
                <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {nonCognitive.aspectAverages.map((asp) => (
                    <div key={asp.aspect} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                        <span style={{ fontWeight: 600 }}>{asp.aspect}</span>
                        <span className="mono" style={{ fontWeight: 700 }}>
                          {asp.averageScore ?? '-'} / 4.00
                        </span>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${asp.averageScore ? Math.min(100, (asp.averageScore / 4) * 100) : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="panel-card" aria-label="Frekuensi pilihan dukungan belajar">
              <div className="panel-header">
                <h3 style={{ fontSize: '1.02rem' }}>
                  Rekap Frekuensi Kebutuhan Dukungan Belajar (Pertanyaan 5)
                </h3>
              </div>
              {nonCognitive.supportFrequency.length === 0 ? (
                <div className="panel-body">
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    Frekuensi dukungan yang dipilih siswa akan tampil di sini setelah angket diisi.
                  </p>
                </div>
              ) : (
                <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {nonCognitive.supportFrequency.map((sup) => (
                    <div
                      key={sup.key}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{sup.label}</span>
                        <span className="badge badge-info mono">{sup.count} siswa</span>
                      </div>
                      {Array.isArray(sup.notes) && sup.notes.length > 0 && (
                        <ul style={{ margin: '6px 0 0', paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          {sup.notes.map((n, i) => (
                            <li key={i}>{n}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

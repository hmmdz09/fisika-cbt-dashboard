import React, { useState, useEffect, useCallback } from 'react';
import { apiRequest } from '../../utils/api.js';
import { QuestionMedia } from '../QuestionMedia.jsx';

const DEFAULT_MCQ_OPTIONS = [
  { key: 'A', text: '' },
  { key: 'B', text: '' },
  { key: 'C', text: '' },
  { key: 'D', text: '' },
  { key: 'E', text: '' },
];

export function QuestionBankPanel({
  assessments = [],
  initialAssessmentId = null,
  tpList = [],
  onDataChanged,
}) {
  const [selectedAssessmentId, setSelectedAssessmentId] = useState(
    initialAssessmentId || (assessments[0]?.id ?? 1)
  );
  const [tpFilter, setTpFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [assessmentMeta, setAssessmentMeta] = useState(null);
  const [questions, setQuestions] = useState([]);

  const [editorItem, setEditorItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [regrading, setRegrading] = useState(false);

  useEffect(() => {
    if (initialAssessmentId) {
      setSelectedAssessmentId(initialAssessmentId);
    }
  }, [initialAssessmentId]);

  const loadQuestions = useCallback(async () => {
    if (!selectedAssessmentId) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiRequest(
        `/api/teacher/assessments/${selectedAssessmentId}/questions`
      );
      setAssessmentMeta(res.assessment);
      setQuestions(res.questions || []);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedAssessmentId]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  useEffect(() => {
    if (!editorItem && !deleteTarget) return undefined;
    function onKey(e) {
      if (e.key === 'Escape' && !saving && !uploadingImg) {
        setEditorItem(null);
        setDeleteTarget(null);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editorItem, deleteTarget, saving, uploadingImg]);

  function openNewQuestionModal() {
    const isPureNonCog = assessmentMeta?.assessmentType === 'diagnostik_non_kognitif';
    setEditorItem({
      isNew: true,
      tp_code: isPureNonCog ? 'Non-Kognitif' : 'TP 1',
      iktp_code: isPureNonCog ? 'Aspek Tambahan' : 'IKTP 1.1',
      cognitive_level: isPureNonCog ? 'Angket' : 'C4',
      question_type: isPureNonCog ? 'likert' : 'mcq',
      prompt: '',
      options: isPureNonCog
        ? [
            { key: 'SS', text: 'Sangat Setuju (SS)', score: 4 },
            { key: 'S', text: 'Setuju (S)', score: 3 },
            { key: 'TS', text: 'Tidak Setuju (TS)', score: 2 },
            { key: 'STS', text: 'Sangat Tidak Setuju (STS)', score: 1 },
          ]
        : DEFAULT_MCQ_OPTIONS.map((o) => ({ ...o })),
      correct_key: isPureNonCog ? null : 'A',
      explanation: '',
      misconceptions: {},
      images: [],
      table_data: null,
    });
  }

  function handleEditorTypeChange(nextType) {
    setEditorItem((prev) => {
      if (!prev || prev.question_type === nextType) return prev;
      if (nextType === 'likert') {
        return {
          ...prev,
          question_type: 'likert',
          tp_code: 'Non-Kognitif',
          cognitive_level: 'Angket',
          correct_key: null,
          options: [
            { key: 'SS', text: 'Sangat Setuju (SS)', score: 4 },
            { key: 'S', text: 'Setuju (S)', score: 3 },
            { key: 'TS', text: 'Tidak Setuju (TS)', score: 2 },
            { key: 'STS', text: 'Sangat Tidak Setuju (STS)', score: 1 },
          ],
          misconceptions: {},
        };
      }
      return {
        ...prev,
        question_type: 'mcq',
        tp_code: prev.tp_code === 'Non-Kognitif' ? 'TP 1' : prev.tp_code,
        cognitive_level: prev.cognitive_level === 'Angket' ? 'C3' : prev.cognitive_level,
        correct_key: 'A',
        options: DEFAULT_MCQ_OPTIONS.map((o) => ({ ...o })),
      };
    });
  }

  function openEditModal(q) {
    setEditorItem({
      isNew: false,
      id: q.id,
      order_index: q.order_index,
      tp_code: q.tp_code,
      iktp_code: q.iktp_code,
      cognitive_level: q.cognitive_level,
      question_type: q.question_type,
      prompt: q.prompt,
      options: (q.options || []).map((o) => ({ ...o })),
      correct_key: q.correct_key || '',
      explanation: q.explanation || '',
      misconceptions: { ...(q.misconceptions || {}) },
      images: Array.isArray(q.images) ? q.images.map((img) => ({ ...img })) : [],
      table_data: q.table_data || null,
    });
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file || !editorItem) return;
    setUploadingImg(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
        reader.readAsDataURL(file);
      });

      const dims = await new Promise((resolve) => {
        const img = new window.Image();
        img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => resolve({ width: 420, height: 240 });
        img.src = dataUrl;
      });

      const uploaded = await apiRequest('/api/teacher/upload-image', {
        method: 'POST',
        body: {
          dataUrl,
          width: dims.width,
          height: dims.height,
          alt: `Gambar skema untuk ${editorItem.iktp_code}`,
          caption: file.name.replace(/\.[^.]+$/, ''),
        },
      });

      setEditorItem((prev) => ({
        ...prev,
        images: [...(prev.images || []), uploaded.image],
      }));
    } catch (err) {
      setStatusMsg({ type: 'danger', text: err.message });
    } finally {
      setUploadingImg(false);
      e.target.value = '';
    }
  }

  async function handleSaveQuestion(e) {
    e.preventDefault();
    if (!editorItem) return;
    setSaving(true);
    setStatusMsg({ type: '', text: '' });
    try {
      if (editorItem.isNew) {
        await apiRequest(`/api/teacher/assessments/${selectedAssessmentId}/questions`, {
          method: 'POST',
          body: editorItem,
        });
        setStatusMsg({ type: 'success', text: 'Butir soal baru berhasil ditambahkan.' });
      } else {
        await apiRequest(`/api/teacher/questions/${editorItem.id}`, {
          method: 'PUT',
          body: editorItem,
        });
        setStatusMsg({
          type: 'success',
          text: `Perubahan pada Soal #${editorItem.order_index} berhasil disimpan.`,
        });
      }
      setEditorItem(null);
      await loadQuestions();
      if (onDataChanged) await onDataChanged();
    } catch (err) {
      setStatusMsg({ type: 'danger', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteQuestion() {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await apiRequest(`/api/teacher/questions/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      setDeleteTarget(null);
      setStatusMsg({ type: 'success', text: 'Butir soal berhasil dihapus dan nomor diurutkan ulang.' });
      await loadQuestions();
      if (onDataChanged) await onDataChanged();
    } catch (err) {
      setStatusMsg({ type: 'danger', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleRegradeAll() {
    setRegrading(true);
    setStatusMsg({ type: '', text: '' });
    try {
      const res = await apiRequest(
        `/api/teacher/assessments/${selectedAssessmentId}/regrade`,
        { method: 'POST' }
      );
      setStatusMsg({
        type: 'success',
        text: `Berhasil menghitung ulang nilai untuk ${res.regradedCount} pengumpulan siswa menggunakan kunci terbaru.`,
      });
      if (onDataChanged) await onDataChanged();
    } catch (err) {
      setStatusMsg({ type: 'danger', text: err.message });
    } finally {
      setRegrading(false);
    }
  }

  const filteredQuestions = questions.filter((q) => {
    if (tpFilter !== 'all' && q.tp_code !== tpFilter) return false;
    if (searchQuery.trim()) {
      const kw = searchQuery.trim().toLowerCase();
      return (
        q.prompt.toLowerCase().includes(kw) ||
        q.iktp_code.toLowerCase().includes(kw) ||
        q.tp_code.toLowerCase().includes(kw)
      );
    }
    return true;
  });

  const uniqueTps = Array.from(new Set(questions.map((q) => q.tp_code)));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section className="panel-card" aria-label="Pengelola bank soal dan kunci jawaban">
        <div className="panel-header">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>Bank Soal, Kunci Jawaban &amp; Pedoman Penskoran</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Tambah, sunting, atau perbarui kunci jawaban, pembahasan, gambar rangkaian, serta
              catatan miskonsepsi untuk setiap paket asesmen.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              disabled={regrading}
              onClick={handleRegradeAll}
            >
              {regrading ? 'Menghitung Ulang...' : 'Hitung Ulang Nilai Siswa'}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-compact"
              onClick={openNewQuestionModal}
            >
              + Tambah Butir Soal
            </button>
          </div>
        </div>

        <div
          className="panel-body"
          style={{
            borderBottom: '1px solid var(--border-subtle)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px',
          }}
        >
          <div className="field-group">
            <label className="field-label" htmlFor="qb-assessment-select">
              Pilih Paket Asesmen
            </label>
            <select
              id="qb-assessment-select"
              className="select-control"
              value={String(selectedAssessmentId)}
              onChange={(e) => {
                setSelectedAssessmentId(Number(e.target.value));
                setTpFilter('all');
              }}
            >
              {assessments.map((a) => (
                <option key={a.id} value={String(a.id)}>
                  {a.title} ({a.questionCount} butir)
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="qb-tp-select">
              Filter Tujuan Pembelajaran (TP)
            </label>
            <select
              id="qb-tp-select"
              className="select-control"
              value={tpFilter}
              onChange={(e) => setTpFilter(e.target.value)}
            >
              <option value="all">Semua TP ({questions.length} butir)</option>
              {uniqueTps.map((tp) => (
                <option key={tp} value={tp}>
                  {tp}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="qb-search-input">
              Cari Teks Soal / IKTP
            </label>
            <input
              id="qb-search-input"
              type="search"
              className="input-control"
              placeholder="Ketik kata kunci soal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {statusMsg.text && (
          <div className="panel-body" style={{ paddingBottom: 0 }}>
            <div className={`alert-banner alert-${statusMsg.type || 'info'}`} role="status">
              <span>{statusMsg.text}</span>
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                style={{ minHeight: '34px', padding: '4px 10px' }}
                onClick={() => setStatusMsg({ type: '', text: '' })}
              >
                Tutup
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="panel-body">
            <div className="alert-banner alert-danger" role="alert">
              <span>{errorMsg}</span>
            </div>
          </div>
        )}

        {loading ? (
          <div className="panel-body">
            <div className="state-box" role="status">
              <p>Memuat daftar butir soal...</p>
            </div>
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="panel-body">
            <div className="state-box">
              <h3 style={{ fontSize: '1rem' }}>Tidak Ada Butir Soal Ditemukan</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Sesuaikan filter pencarian atau tambahkan butir soal baru ke paket ini.
              </p>
            </div>
          </div>
        ) : (
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredQuestions.map((q) => (
              <article
                key={q.id}
                style={{
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '16px',
                  backgroundColor: 'var(--bg-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '1rem' }}>
                      No. {q.order_index}
                    </span>
                    {assessmentMeta?.assessmentType === 'diagnostik' && (
                      <span className={`badge ${q.question_type === 'mcq' ? 'badge-info' : 'badge-success'}`}>
                        {q.question_type === 'mcq' ? 'Bagian I: Kognitif' : 'Bagian II: Non-Kognitif'}
                      </span>
                    )}
                    <span className="badge badge-info mono">{q.tp_code}</span>
                    <span className="badge badge-info mono">{q.cognitive_level}</span>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {q.iktp_code}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-compact"
                      onClick={() => openEditModal(q)}
                    >
                      Edit Soal &amp; Kunci
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-compact"
                      onClick={() => setDeleteTarget(q)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>

                <p style={{ whiteSpace: 'pre-line', fontSize: '0.95rem' }}>{q.prompt}</p>
                <QuestionMedia tableData={q.table_data} images={q.images} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '4px' }}>
                  {(q.options || []).map((opt) => {
                    const isKey = q.correct_key && opt.key === q.correct_key;
                    const mis = q.misconceptions?.[opt.key];
                    return (
                      <div
                        key={opt.key}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '6px',
                          border: isKey
                            ? '1.5px solid var(--tone-success-border)'
                            : '1px solid var(--border-subtle)',
                          backgroundColor: isKey ? 'var(--tone-success-bg)' : 'var(--bg-surface)',
                          color: isKey ? 'var(--tone-success-fg)' : 'var(--text-primary)',
                          fontSize: '0.885rem',
                        }}
                      >
                        <div>
                          <strong className="mono">{opt.key}.</strong> {opt.text}
                          {isKey && (
                            <span className="badge badge-success" style={{ marginLeft: '8px' }}>
                              Kunci Jawaban
                            </span>
                          )}
                          {opt.score !== undefined && (
                            <span className="badge badge-info mono" style={{ marginLeft: '8px' }}>
                              Skor {opt.score}
                            </span>
                          )}
                        </div>
                        {mis && (
                          <div style={{ fontSize: '0.8rem', color: 'var(--tone-warning-fg)', marginTop: '3px' }}>
                            Indikasi miskonsepsi: {mis}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {q.explanation && (
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.85rem',
                    }}
                  >
                    <strong>Pembahasan:</strong> {q.explanation}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {editorItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editor-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) setEditorItem(null);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '820px' }}>
            <div className="modal-header">
              <h3 id="editor-modal-title" style={{ fontSize: '1.12rem' }}>
                {editorItem.isNew
                  ? 'Tambah Butir Soal Baru'
                  : `Edit Butir Soal #${editorItem.order_index}`}
              </h3>
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                disabled={saving}
                onClick={() => setEditorItem(null)}
              >
                Tutup (Esc)
              </button>
            </div>

            <form onSubmit={handleSaveQuestion} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {editorItem.isNew && assessmentMeta?.assessmentType === 'diagnostik' && (
                  <div className="field-group">
                    <label className="field-label" htmlFor="ed-q-section-type">
                      Bagian Soal Diagnostik
                    </label>
                    <select
                      id="ed-q-section-type"
                      className="select-control"
                      value={editorItem.question_type}
                      onChange={(e) => handleEditorTypeChange(e.target.value)}
                    >
                      <option value="mcq">Bagian I: Soal Kognitif (Pilihan Ganda A-E)</option>
                      <option value="likert">Bagian II: Angket Non-Kognitif (Skala SS/S/TS/STS)</option>
                    </select>
                  </div>
                )}

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div className="field-group">
                    <label className="field-label" htmlFor="ed-tp-code">
                      Kode TP
                    </label>
                    <input
                      id="ed-tp-code"
                      list="tp-datalist"
                      className="input-control mono"
                      value={editorItem.tp_code}
                      onChange={(e) =>
                        setEditorItem((prev) => ({ ...prev, tp_code: e.target.value }))
                      }
                      required
                    />
                    <datalist id="tp-datalist">
                      {tpList.map((t) => (
                        <option key={t.code} value={t.code} />
                      ))}
                      <option value="Non-Kognitif" />
                    </datalist>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="ed-iktp-code">
                      Kode IKTP / Materi Prasyarat
                    </label>
                    <input
                      id="ed-iktp-code"
                      className="input-control"
                      value={editorItem.iktp_code}
                      onChange={(e) =>
                        setEditorItem((prev) => ({ ...prev, iktp_code: e.target.value }))
                      }
                      required
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="ed-cog-level">
                      Level Kognitif
                    </label>
                    <input
                      id="ed-cog-level"
                      className="input-control mono"
                      value={editorItem.cognitive_level}
                      onChange={(e) =>
                        setEditorItem((prev) => ({ ...prev, cognitive_level: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="ed-prompt">
                    Naskah Pertanyaan
                  </label>
                  <textarea
                    id="ed-prompt"
                    className="textarea-control"
                    rows={4}
                    value={editorItem.prompt}
                    onChange={(e) =>
                      setEditorItem((prev) => ({ ...prev, prompt: e.target.value }))
                    }
                    required
                  />
                </div>

                <div
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      Gambar Skema / Alat Ukur ({(editorItem.images || []).length})
                    </span>
                    <label className="btn btn-secondary btn-compact clickable-option">
                      <span>{uploadingImg ? 'Mengunggah...' : 'Unggah Gambar PNG/JPG'}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        disabled={uploadingImg}
                        onChange={handleImageUpload}
                      />
                    </label>
                  </div>

                  {(editorItem.images || []).map((img, idx) => (
                    <div
                      key={`${img.src}_${idx}`}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        padding: '8px',
                        backgroundColor: 'var(--bg-surface)',
                        borderRadius: '6px',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <img
                        src={img.src}
                        width={96}
                        height={60}
                        alt={img.alt || 'Pratinjau gambar'}
                        style={{ objectFit: 'contain', backgroundColor: '#ffffff', borderRadius: '4px' }}
                      />
                      <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <input
                          type="text"
                          className="input-control"
                          aria-label={`Keterangan gambar ${idx + 1}`}
                          placeholder="Keterangan gambar (caption)"
                          value={img.caption || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setEditorItem((prev) => {
                              const nextImgs = [...prev.images];
                              nextImgs[idx] = { ...nextImgs[idx], caption: val };
                              return { ...prev, images: nextImgs };
                            });
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger btn-compact"
                        onClick={() =>
                          setEditorItem((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx),
                          }))
                        }
                      >
                        Hapus Gambar
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Pilihan Jawaban{editorItem.question_type === 'mcq' ? ', Kunci & Indikasi Miskonsepsi' : ''}
                  </div>

                  {editorItem.options.map((opt, idx) => (
                    <div
                      key={opt.key}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-subtle)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <span className="badge badge-info mono">Opsi {opt.key}</span>
                        {editorItem.question_type === 'mcq' && (
                          <label className="clickable-option" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600 }}>
                            <input
                              type="radio"
                              name="editor-correct-key"
                              checked={editorItem.correct_key === opt.key}
                              onChange={() =>
                                setEditorItem((prev) => ({ ...prev, correct_key: opt.key }))
                              }
                            />
                            <span>Jadikan Kunci Jawaban</span>
                          </label>
                        )}
                      </div>

                      <input
                        type="text"
                        className="input-control"
                        aria-label={`Teks pilihan ${opt.key}`}
                        placeholder={`Isi teks pilihan ${opt.key}`}
                        value={opt.text}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditorItem((prev) => {
                            const nextOpts = [...prev.options];
                            nextOpts[idx] = { ...nextOpts[idx], text: val };
                            return { ...prev, options: nextOpts };
                          });
                        }}
                        required
                      />

                      {editorItem.question_type === 'mcq' && editorItem.correct_key !== opt.key && (
                        <input
                          type="text"
                          className="input-control"
                          aria-label={`Indikasi miskonsepsi pilihan ${opt.key}`}
                          placeholder={`Opsional: indikasi miskonsepsi bila siswa memilih pengecoh ${opt.key}`}
                          value={editorItem.misconceptions?.[opt.key] || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setEditorItem((prev) => ({
                              ...prev,
                              misconceptions: {
                                ...(prev.misconceptions || {}),
                                [opt.key]: val,
                              },
                            }));
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="ed-explanation">
                    Pembahasan / Penyelesaian Soal
                  </label>
                  <textarea
                    id="ed-explanation"
                    className="textarea-control"
                    rows={3}
                    placeholder="Tuliskan langkah perhitungan atau konsep fisis..."
                    value={editorItem.explanation}
                    onChange={(e) =>
                      setEditorItem((prev) => ({ ...prev, explanation: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={saving}
                  onClick={() => setEditorItem(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Menyimpan...' : 'Simpan Butir Soal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="del-q-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) setDeleteTarget(null);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '460px' }}>
            <div className="modal-header">
              <h3 id="del-q-title" style={{ fontSize: '1.08rem' }}>
                Hapus Soal Nomor {deleteTarget.order_index}?
              </h3>
            </div>
            <div className="modal-body">
              <p>
                Butir soal <strong>{deleteTarget.iktp_code}</strong> akan dihapus dari paket ini dan
                nomor urut soal berikutnya akan disesuaikan otomatis.
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={saving}
                onClick={() => setDeleteTarget(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={saving}
                onClick={handleDeleteQuestion}
              >
                {saving ? 'Menghapus...' : 'Ya, Hapus Soal'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

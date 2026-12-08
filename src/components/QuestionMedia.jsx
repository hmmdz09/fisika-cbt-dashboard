import React, { useState, useEffect } from 'react';

export function QuestionMedia({ tableData, images }) {
  const [zoomedImg, setZoomedImg] = useState(null);

  useEffect(() => {
    if (!zoomedImg) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setZoomedImg(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedImg]);

  const hasTable =
    tableData &&
    Array.isArray(tableData.headers) &&
    tableData.headers.length > 0 &&
    Array.isArray(tableData.rows);
  const hasImages = Array.isArray(images) && images.length > 0;

  if (!hasTable && !hasImages) return null;

  return (
    <>
      {hasImages && (
        <div className="diagram-gallery">
          {images.map((img, idx) => (
            <figure className="diagram-figure" key={`${img.src}_${idx}`}>
              <img
                src={img.src}
                width={img.width || 360}
                height={img.height || 200}
                alt={img.alt || 'Skema rangkaian listrik pada soal'}
              />
              {img.caption && (
                <figcaption className="diagram-caption">{img.caption}</figcaption>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                style={{ minHeight: '38px', fontSize: '0.8125rem' }}
                onClick={() => setZoomedImg(img)}
              >
                Perbesar Gambar
              </button>
            </figure>
          ))}
        </div>
      )}

      {hasTable && (
        <div className="physics-table-wrap">
          <table className="physics-table">
            {tableData.caption && <caption>{tableData.caption}</caption>}
            <thead>
              <tr>
                {tableData.headers.map((h, i) => (
                  <th key={`${h}_${i}`} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className={cIdx > 0 ? 'mono' : undefined}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {zoomedImg && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau gambar rangkaian diperbesar"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedImg(null);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '900px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.05rem' }}>
                {zoomedImg.caption || 'Detail Gambar Soal'}
              </h3>
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                onClick={() => setZoomedImg(null)}
              >
                Tutup (Esc)
              </button>
            </div>
            <div
              className="modal-body"
              style={{
                backgroundColor: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <img
                src={zoomedImg.src}
                width={zoomedImg.width || 640}
                height={zoomedImg.height || 380}
                alt={zoomedImg.alt || 'Gambar soal diperbesar'}
                style={{ maxWidth: '100%', height: 'auto' }}
              />
              {zoomedImg.alt && (
                <p style={{ color: '#334155', fontSize: '0.875rem', textAlign: 'center' }}>
                  {zoomedImg.alt}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

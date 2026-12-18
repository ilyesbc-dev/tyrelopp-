import React, { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/initialState';
import { RouteId, StockyardState } from '../types';
import { drawInspectionCanvas, generateSimulatedTyres } from '../utils/inspection';
import { QrCode } from '../components/QrCode';

interface StockyardModuleProps {
  stockyard: StockyardState;
  onLoadSample: () => void;
  onUploadFile: (file: File) => void;
  onRunInspection: () => void;
  onReset: () => void;
  onChangeCount: (n: number) => void;
  onConfirm: (source: string) => void;
  onViewTrace: (batchId: string) => void;
  onNavigate: (route: RouteId) => void;
}

export const StockyardModule: React.FC<StockyardModuleProps> = ({
  stockyard,
  onLoadSample,
  onUploadFile,
  onRunInspection,
  onReset,
  onChangeCount,
  onConfirm,
  onViewTrace,
  onNavigate,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sourceInput, setSourceInput] = useState('Garage Amrane Auto, Sétif');
  const stage = stockyard.stage;
  const progress = stockyard.p ?? 0;

  useEffect(() => {
    if (stage >= 1) {
      drawInspectionCanvas(
        canvasRef.current,
        stockyard.T || generateSimulatedTyres(50, 5),
        {
          img: stockyard.img,
          box: stage >= 2 && !!stockyard.T,
          progress,
        }
      );
    }
  }, [stage, stockyard.T, stockyard.img, progress]);

  const progressLabel =
    progress < 34 ? 'Detecting tyres…' : progress < 68 ? 'Classifying categories…' : 'Estimating count…';

  return (
    <>
      <div className="note">
        Simulation: this prototype does not run real AI inference. Detection results are generated
        for demonstration.
      </div>

      <div className="grid g2" style={{ marginTop: '1rem' }}>
        <div className="card">
          <h3>Inspection photo</h3>
          {stage === 0 ? (
            <>
              <label
                className="btn o"
                style={{ display: 'block', textAlign: 'center', cursor: 'pointer', padding: '2.5rem 1rem' }}
              >
                Choose a tyre pile photograph
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onUploadFile(file);
                  }}
                />
              </label>
              <p style={{ textAlign: 'center', margin: '0.8rem 0 0' }}>
                <button className="btn" onClick={onLoadSample}>
                  Use sample pile photo
                </button>
              </p>
            </>
          ) : (
            <div className="cvw">
              <canvas ref={canvasRef} id="cv" />
              {stage === 2 && <i className="beam" />}
              <span className="hud">
                {stage === 2
                  ? `Detected ${Math.ceil((stockyard.T?.length || 0) * (progress / 100))} tyres…`
                  : stage >= 3
                  ? `${stockyard.n} tyres, simulated overlay`
                  : 'Photo ready'}
              </span>
            </div>
          )}

          {stage === 1 && (
            <p style={{ margin: '0.8rem 0 0' }}>
              <button className="btn" onClick={onRunInspection}>
                Run simulated inspection
              </button>{' '}
              <button className="btn o" onClick={onReset}>
                Change photo
              </button>
            </p>
          )}

          {stage === 2 && (
            <>
              <div className="bar" style={{ marginTop: '0.8rem' }}>
                <i style={{ width: `${progress}%` }} />
              </div>
              <p className="sm mut" style={{ marginTop: '0.4rem' }}>
                {progressLabel}
              </p>
            </>
          )}
        </div>

        <div className="card">
          {stage === 2 && (
            <>
              <div className="spin" />
              <h3>Analysing the photo</h3>
              <p className="mut">
                Counting tyres and sorting them into categories. Simulated for this demo.
              </p>
            </>
          )}

          {stage < 2 && (
            <>
              <h3>Results</h3>
              <p className="mut">
                Upload or load a photo, then run the inspection to see the estimated count,
                categories and confidence.
              </p>
            </>
          )}

          {stage === 3 && (
            <>
              <h3>Estimated tyres</h3>
              <p className="mut sm">
                AI estimate: {stockyard.est}. Edit the count if the operator sees a different number.
              </p>
              <input
                type="number"
                min={0}
                value={stockyard.n ?? 0}
                onChange={(e) => onChangeCount(Number(e.target.value))}
                style={{ fontSize: '1.6rem', fontWeight: 800, maxWidth: '160px' }}
              />
              <p className="sm mut" style={{ marginTop: '0.4rem' }}>
                Original estimate is kept in the record.
              </p>

              {[0, 1, 2].map((catIdx) => {
                const items = (stockyard.T || []).filter((t) => t.c === catIdx);
                const avgConf = items.length
                  ? Math.round((items.reduce((s, t) => s + t.f, 0) / items.length) * 100)
                  : 0;
                const pct = stockyard.T?.length ? (items.length / stockyard.T.length) * 100 : 0;
                return (
                  <div key={catIdx}>
                    <p className="sm" style={{ margin: '0.6rem 0 0.2rem' }}>
                      {CATEGORIES[catIdx]}: {items.length} tyres, avg confidence {avgConf}%
                    </p>
                    <div className="bar">
                      <i style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}

              <label>Source</label>
              <input value={sourceInput} onChange={(e) => setSourceInput(e.target.value)} />
              <p>
                <button
                  className="btn"
                  style={{ marginTop: '1rem' }}
                  onClick={() => onConfirm(sourceInput)}
                >
                  Confirm inspection
                </button>
              </p>
            </>
          )}

          {stage === 4 && stockyard.b && (
            <>
              <h3>Batch record {stockyard.b.id}</h3>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <QrCode batchId={stockyard.b.id} id="qr" />
                <div className="sm">
                  <p>
                    Source: {stockyard.b.src}
                    <br />
                    AI estimate: {stockyard.b.est}
                    <br />
                    Confirmed count: {stockyard.b.cnt}
                    <br />
                    Status: <span className="chip">{stockyard.b.st}</span>
                  </p>
                </div>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <button className="btn s" onClick={() => onViewTrace(stockyard.b!.id)}>
                  View traceability
                </button>{' '}
                <button className="btn o s" onClick={() => onNavigate('tyres')}>
                  See marketplace listing
                </button>{' '}
                <button className="btn o s" onClick={onReset}>
                  Inspect another
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
};

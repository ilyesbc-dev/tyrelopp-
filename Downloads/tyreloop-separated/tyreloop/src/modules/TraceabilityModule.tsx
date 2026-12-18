import React from 'react';
import { Batch } from '../types';
import { QrCode } from '../components/QrCode';

interface TraceabilityModuleProps {
  batches: Batch[];
  selectedId: string;
  onSelectBatch: (id: string) => void;
}

export const TraceabilityModule: React.FC<TraceabilityModuleProps> = ({
  batches,
  selectedId,
  onSelectBatch,
}) => {
  const batch = batches.find((b) => b.id === selectedId) || batches[0];

  return (
    <>
      <div className="seg">
        {batches.map((b) => (
          <button
            key={b.id}
            className={`btn s${b.id === batch.id ? '' : ' o'}`}
            onClick={() => onSelectBatch(b.id)}
          >
            {b.id}
          </button>
        ))}
      </div>

      <div className="grid g2">
        <div className="card">
          <h3>{batch.id}</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <QrCode batchId={batch.id} id="qr" />
            <p className="sm">
              Source: {batch.src}, {batch.loc}
              <br />
              Photographs: {batch.ph}
              <br />
              Status: <span className="chip">{batch.st}</span>
            </p>
          </div>
          <table style={{ marginTop: '1rem' }}>
            <tbody>
              <tr>
                <td>AI estimate (original)</td>
                <td>{batch.est} tyres</td>
              </tr>
              <tr>
                <td>Operator-confirmed</td>
                <td>
                  {batch.cnt} tyres{batch.cnt !== batch.est ? ' (corrected)' : ''}
                </td>
              </tr>
              <tr>
                <td>Facility count</td>
                <td>{batch.act ? `${batch.act.cnt} tyres` : 'Pending'}</td>
              </tr>
              <tr>
                <td>Measured mass</td>
                <td>{batch.act ? `${batch.act.kg} kg (scale)` : 'Not weighed yet'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Audit history</h3>
          <div className="tl">
            {batch.ev.map(([ts, msg], i) => (
              <div key={i}>
                <b className="sm">{ts}</b>
                <br />
                {msg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

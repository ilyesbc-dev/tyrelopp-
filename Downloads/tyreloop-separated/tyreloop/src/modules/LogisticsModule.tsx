import React from 'react';
import { Pickup } from '../types';

interface LogisticsModuleProps {
  pickups: Pickup[];
  onAdvanceStatus: (pickupId: string) => void;
}

export const LogisticsModule: React.FC<LogisticsModuleProps> = ({
  pickups,
  onAdvanceStatus,
}) => (
  <div className="card tw">
    <h3>Pickup requests</h3>
    {pickups.length ? (
      <table>
        <thead>
          <tr>
            <th>Pickup</th>
            <th>Batch</th>
            <th>Route</th>
            <th>Transporter</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {pickups.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.b}</td>
              <td>{p.r}</td>
              <td>
                {p.d}
                <br />
                <span className="sm mut">{p.v}</span>
              </td>
              <td>
                <span className={`chip${p.i < 3 ? ' w live' : ''}`}>{p.s}</span>
                <div className="bar" style={{ marginTop: '0.3rem' }}>
                  <i
                    className={p.i > 0 && p.i < 3 ? 'live' : ''}
                    style={{ width: `${p.i * 33.4}%` }}
                  />
                </div>
              </td>
              <td>
                <button
                  className="btn o s"
                  disabled={p.i >= 3}
                  onClick={() => onAdvanceStatus(p.id)}
                >
                  Advance status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ) : (
      <p className="mut">No pickups yet. They appear when a recycler requests a batch.</p>
    )}
  </div>
);

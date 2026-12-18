import React from 'react';
import { DumpReport } from '../types';

interface TyreGuardModuleProps {
  reports: DumpReport[];
  onChangeStatus: (reportId: string, status: DumpReport['st']) => void;
}

const RISK_WEIGHT: Record<DumpReport['risk'], number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

const riskChipClass = (risk: DumpReport['risk']) =>
  risk === 'High' ? 'r' : risk === 'Medium' ? 'w' : '';

export const TyreGuardModule: React.FC<TyreGuardModuleProps> = ({
  reports,
  onChangeStatus,
}) => {
  const sorted = [...reports].sort((a, b) => RISK_WEIGHT[b.risk] - RISK_WEIGHT[a.risk]);

  return (
    <>
      <div className="grid g4">
        {(['High', 'Medium', 'Low'] as const).map((risk) => (
          <div key={risk} className="card kpi">
            <b>{reports.filter((r) => r.risk === risk && r.st !== 'Resolved').length}</b>
            Open {risk.toLowerCase()} risk
          </div>
        ))}
        <div className="card kpi">
          <b>{reports.filter((r) => r.st === 'Resolved').length}</b>
          Resolved
        </div>
      </div>

      <div className="card tw" style={{ marginTop: '1rem' }}>
        <h3>Reported sites, highest priority first</h3>
        <table>
          <thead>
            <tr>
              <th>Priority</th>
              <th>Site</th>
              <th>Report</th>
              <th>Risk</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r, i) => (
              <tr key={r.id}>
                <td>{i + 1}</td>
                <td>{r.loc}</td>
                <td>{r.d}</td>
                <td>
                  <span className={`chip ${riskChipClass(r.risk)}`}>{r.risk}</span>
                </td>
                <td>
                  <select
                    value={r.st}
                    onChange={(e) => onChangeStatus(r.id, e.target.value as DumpReport['st'])}
                  >
                    {(['New', 'Under review', 'Assigned', 'Resolved'] as const).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

import React from 'react';
import { Batch, MaterialLot, Order, Pickup, Quote, RouteId, StockyardState } from '../types';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface OverviewModuleProps {
  batches: Batch[];
  lots: MaterialLot[];
  pickups: Pickup[];
  orders: Order[];
  quotes: Quote[];
  transactions: [string, string, string][];
  activity: string[];
  demoMode: boolean;
  lastBatch: Batch | null;
  stockyard: StockyardState;
  sawMarketplace: boolean;
  onToggleDemo: () => void;
  onRunStep: (action: string) => void;
}

const MONTH_VALUES = [120, 160, 140, 210, 260, 310];
const MONTH_LABELS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const OverviewModule: React.FC<OverviewModuleProps> = ({
  batches,
  lots,
  pickups,
  orders,
  quotes,
  transactions,
  activity,
  demoMode,
  lastBatch,
  stockyard,
  sawMarketplace,
  onToggleDemo,
  onRunStep,
}) => {
  const totalTyres =
    12480 +
    batches.reduce((acc, b) => acc + (b.cnt > 0 && b.id > 'TL-2026-0430' ? b.cnt : 0), 0);
  const totalRecKg = lots.reduce(
    (acc, l) => acc + parseInt(l.qty.replace(/\D/g, ''), 10),
    0
  );
  const pendingPickups = pickups.filter((p) => p.i < 3).length;
  const maxBar = Math.max(...MONTH_VALUES);

  const lastOrder = lastBatch && orders.find((o) => o.b === lastBatch.id);
  const lastPickup = lastBatch && pickups.find((p) => p.b === lastBatch.id);

  const journey: { label: string; action: string; done: boolean }[] = [
    { label: 'Load sample photos', action: 'sample', done: stockyard.stage >= 1 || !!lastBatch },
    { label: 'Run simulated AI inspection', action: 'run', done: stockyard.stage >= 3 || !!lastBatch },
    {
      label: 'Correct the estimated count',
      action: 'corr',
      done: !!stockyard.corr || (!!lastBatch && lastBatch.cnt !== lastBatch.est),
    },
    { label: 'Confirm and generate QR batch', action: 'cf', done: !!lastBatch },
    { label: 'Recycler finds batch in marketplace', action: 'mk', done: !!lastBatch && sawMarketplace },
    { label: 'Recycler requests the batch', action: 'ord', done: !!lastOrder },
    { label: 'Transporter accepts the pickup', action: 'acc', done: !!lastPickup && lastPickup.i >= 1 },
    { label: 'Recycler verifies and weighs the batch', action: 'ver', done: !!lastBatch?.act },
    {
      label: 'Recovered rubber and steel are listed',
      action: 'sort',
      done: !!lastBatch && lots.some((l) => l.src === lastBatch.id),
    },
    {
      label: 'Industrial buyer requests a quotation',
      action: 'qt',
      done: !!lastBatch && quotes.some((q) => q.src === lastBatch.id),
    },
  ];

  const recentRows = [
    ...orders.map((o) => [o.b, 'Requested by GreenCycle', 'Pending quote']),
    ...quotes.map((q) => [q.lot, 'Quotation requested', q.qty]),
    ...transactions,
  ].slice(0, 5);

  return (
    <>
      <div className="grid g4">
        <div className="card kpi">
          <AnimatedCounter target={totalTyres} />
          Tyres collected (demo)
        </div>
        <div className="card kpi">
          <AnimatedCounter target={batches.filter((b) => b.st !== 'Processed').length} />
          Active batches
        </div>
        <div className="card kpi">
          <AnimatedCounter target={+(totalRecKg / 1000).toFixed(1)} decimals={1} />
          Recovered materials listed (t)
        </div>
        <div className="card kpi">
          <AnimatedCounter target={pendingPickups} />
          Pending pickups
        </div>
      </div>

      {demoMode ? (
        <div className="card" style={{ marginTop: '1rem' }}>
          <h3>Demo journey</h3>
          <p className="sm mut">
            Each step runs the real prototype action. Steps follow the order shown; the Run button
            explains what is missing.
          </p>
          {journey.map((step, i) => (
            <div key={step.action} className={`step${step.done ? ' d' : ''}`}>
              <i>{step.done ? '✓' : i + 1}</i>
              <span style={{ flex: 1 }}>{step.label}</span>
              <button className="btn o s" onClick={() => onRunStep(step.action)}>
                Run
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="note" style={{ marginTop: '1rem' }}>
          Want the guided walkthrough?{' '}
          <button className="btn s" onClick={onToggleDemo}>
            Start demo mode
          </button>
        </div>
      )}

      <div className="grid g2" style={{ marginTop: '1rem' }}>
        <div className="card">
          <h3>Tyres collected per month</h3>
          <svg viewBox="0 0 300 130" width="100%" role="img" aria-label="Tyres collected per month, demo data">
            {MONTH_VALUES.map((val, i) => (
              <g key={MONTH_LABELS[i]}>
                <rect
                  className="gr"
                  style={{ animationDelay: `${i * 90}ms` }}
                  x={12 + i * 48}
                  y={110 - (val / maxBar) * 95}
                  width={34}
                  height={(val / maxBar) * 95}
                  rx={3}
                  fill="#24A148"
                />
                <text x={29 + i * 48} y={126} fontSize={10} textAnchor="middle" fill="currentColor">
                  {MONTH_LABELS[i]}
                </text>
                <text
                  x={29 + i * 48}
                  y={104 - (val / maxBar) * 95}
                  fontSize={10}
                  textAnchor="middle"
                  fill="currentColor"
                >
                  {val}
                </text>
              </g>
            ))}
          </svg>
          <p className="sm mut">Demo data</p>
        </div>

        <div className="card">
          <h3>Environmental impact (demo)</h3>
          <p className="sm">Tyres kept out of dumping sites</p>
          <div className="bar">
            <i style={{ width: '72%' }} />
          </div>
          <p className="sm" style={{ marginTop: '0.8rem' }}>
            Material recovery rate
          </p>
          <div className="bar">
            <i style={{ width: '58%' }} />
          </div>
          <p className="sm" style={{ marginTop: '0.8rem' }}>
            Batches with full traceability
          </p>
          <div className="bar">
            <i style={{ width: '100%' }} />
          </div>
        </div>
      </div>

      <div className="grid g2" style={{ marginTop: '1rem' }}>
        <div className="card">
          <h3>Recent transactions</h3>
          <table>
            <tbody>
              {recentRows.map((r, i) => (
                <tr key={`${r[0]}-${i}`}>
                  <td>{r[0]}</td>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h3>Platform activity</h3>
          {activity.slice(0, 6).map((a, i) => (
            <p key={i} className="sm" style={{ margin: '0.3rem 0' }}>
              {a}
            </p>
          ))}
        </div>
      </div>
    </>
  );
};

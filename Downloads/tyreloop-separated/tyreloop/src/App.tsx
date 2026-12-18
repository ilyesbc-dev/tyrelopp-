import React, { useEffect, useRef, useState } from 'react';
import {
  CATEGORIES,
  INITIAL_ACTIVITY,
  INITIAL_BATCHES,
  INITIAL_LOTS,
  INITIAL_REPORTS,
  INITIAL_TRANSACTIONS,
  nowTimestamp,
} from './data/initialState';
import {
  Batch,
  DumpReport,
  MaterialLot,
  Order,
  Pickup,
  Quote,
  RouteId,
  StockyardState,
  ToastItem,
} from './types';
import { generateSimulatedTyres } from './utils/inspection';
import { HomePage } from './pages/HomePage';
import { DashboardLayout } from './components/DashboardLayout';
import { Modal } from './components/Modal';
import { Toasts } from './components/Toasts';
import { QrCode } from './components/QrCode';
import { OverviewModule } from './modules/OverviewModule';
import { StockyardModule } from './modules/StockyardModule';
import { TyreMarketplaceModule } from './modules/TyreMarketplaceModule';
import { MaterialsMarketplaceModule } from './modules/MaterialsMarketplaceModule';
import { RecyclerModule } from './modules/RecyclerModule';
import { LogisticsModule } from './modules/LogisticsModule';
import { CitizenReportsModule } from './modules/CitizenReportsModule';
import { TyreGuardModule } from './modules/TyreGuardModule';
import { TraceabilityModule } from './modules/TraceabilityModule';
import { SettingsModule } from './modules/SettingsModule';

const VALID_ROUTES: RouteId[] = [
  'home',
  'overview',
  'stockyard',
  'tyres',
  'materials',
  'recycler',
  'logistics',
  'citizen',
  'guard',
  'trace',
  'settings',
];

function getRouteFromHash(): RouteId {
  const hash = window.location.hash.slice(1) as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

type ModalState =
  | { type: 'none' }
  | { type: 'signin' }
  | { type: 'join' }
  | { type: 'notifications' }
  | { type: 'batchDetails'; batch: Batch }
  | { type: 'requestBatch'; batch: Batch }
  | { type: 'verifyBatch'; batch: Batch }
  | { type: 'requestQuote'; lot: MaterialLot };

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteId>(getRouteFromHash);
  const [demoMode, setDemoMode] = useState(false);
  const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);
  const [lots, setLots] = useState<MaterialLot[]>(INITIAL_LOTS);
  const [reports, setReports] = useState<DumpReport[]>(INITIAL_REPORTS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [pickups, setPickups] = useState<Pickup[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [notes, setNotes] = useState<[string, string][]>([]);
  const [activity, setActivity] = useState<string[]>(INITIAL_ACTIVITY);
  const [selectedTraceId, setSelectedTraceId] = useState('TL-2026-0427');
  const [lastBatchId, setLastBatchId] = useState<string | null>(null);
  const [sawMarketplace, setSawMarketplace] = useState(false);
  const [nextId, setNextId] = useState(431);
  const [stockyard, setStockyard] = useState<StockyardState>({ stage: 0 });
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });

  // Modal form local state
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPass, setSignInPass] = useState('');
  const [joinOrg, setJoinOrg] = useState('');
  const [joinRole, setJoinRole] = useState('Tyre generator');
  const [joinEmail, setJoinEmail] = useState('');
  const [verifyCount, setVerifyCount] = useState(0);
  const [verifyKg, setVerifyKg] = useState('');
  const [quoteQty, setQuoteQty] = useState('1000');
  const [quoteBuyer, setQuoteBuyer] = useState('Steel foundry Setif (demo)');

  const scanTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onHash = () => {
      const next = getRouteFromHash();
      setRoute(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (nextRoute: RouteId) => {
    window.location.hash = nextRoute;
    setRoute(nextRoute);
    window.scrollTo(0, 0);
  };

  const notify = (message: string) => {
    const ts = nowTimestamp();
    setNotes((prev) => [[ts, message], ...prev]);
    setActivity((prev) => [message, ...prev]);
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const toggleDemo = () => {
    setDemoMode((prev) => {
      const next = !prev;
      notify(next ? 'Demo mode on' : 'Demo mode off');
      if (next && route !== 'overview') {
        navigate('overview');
      }
      return next;
    });
  };

  const lastBatch = lastBatchId ? batches.find((b) => b.id === lastBatchId) || null : null;

  // Stockyard actions
  const loadSample = () => {
    setStockyard({ stage: 1, sample: true, seed: 11 });
  };

  const uploadStockyardFile = (file: File) => {
    const img = new Image();
    img.onload = () => {
      setStockyard({
        stage: 1,
        img,
        seed: Math.floor(Math.random() * 999) + 1,
      });
    };
    img.src = URL.createObjectURL(file);
  };

  const runInspection = () => {
    if (stockyard.stage !== 1) {
      notify(stockyard.stage >= 2 ? 'Inspection already ran' : 'Load a photo first (step 1)');
      return;
    }
    const count = 40 + Math.floor(Math.random() * 30);
    const tyres = generateSimulatedTyres(
      count,
      stockyard.seed || Math.floor(Math.random() * 999) + 1,
      !!stockyard.img
    );
    setStockyard((prev) => ({
      ...prev,
      stage: 2,
      p: 0,
      est: count,
      n: count,
      T: tyres,
    }));

    if (scanTimerRef.current) window.clearInterval(scanTimerRef.current);
    scanTimerRef.current = window.setInterval(() => {
      setStockyard((prev) => {
        const nextP = (prev.p || 0) + 6;
        if (nextP >= 100) {
          if (scanTimerRef.current) window.clearInterval(scanTimerRef.current);
          return { ...prev, stage: 3, p: 100 };
        }
        return { ...prev, p: nextP };
      });
    }, 110);
  };

  const correctCount = () => {
    if (stockyard.stage !== 3) {
      notify('Run the inspection first (step 2)');
      return;
    }
    setStockyard((prev) => ({
      ...prev,
      n: (prev.est || 0) + 4,
      corr: true,
    }));
  };

  const confirmInspection = (sourceText = 'Garage Amrane Auto, Sétif') => {
    if (stockyard.stage !== 3 || !stockyard.T) {
      notify(stockyard.stage === 4 ? 'Batch already confirmed' : 'Run the inspection first');
      return;
    }
    const parts = (sourceText || 'Garage Amrane Auto, Sétif').split(',');
    const id = `TL-2026-0${nextId}`;
    setNextId((prev) => prev + 1);

    const counts = [0, 1, 2].map((k) => stockyard.T!.filter((t) => t.c === k).length);
    const cat = CATEGORIES[counts.indexOf(Math.max(...counts))];
    const est = stockyard.est || 0;
    const cnt = stockyard.n ?? est;
    const meanConf = Math.round(
      (stockyard.T.reduce((a, t) => a + t.f, 0) / stockyard.T.length) * 100
    );

    const events: [string, string][] = [
      [nowTimestamp(), 'Photo uploaded (1)'],
      [nowTimestamp(), `AI estimate: ${est} tyres (simulated)`],
      [
        nowTimestamp(),
        cnt !== est
          ? `Operator corrected the count from ${est} to ${cnt}; estimate kept`
          : 'Operator confirmed the estimate',
      ],
      [nowTimestamp(), 'Inspection confirmed, QR batch record generated'],
    ];

    const newBatch: Batch = {
      id,
      src: parts[0].trim(),
      loc: (parts[1] || 'Sétif').trim(),
      est,
      cnt,
      cat,
      sup: parts[0].trim(),
      insp: 'AI + human review',
      st: 'Available',
      ph: 1,
      conf: meanConf,
      ev: events,
    };

    setBatches((prev) => [newBatch, ...prev]);
    setLastBatchId(id);
    setStockyard((prev) => ({ ...prev, stage: 4, b: newBatch }));
    notify(`Batch ${id} created and listed`);
  };

  // Marketplace & logistics actions
  const orderBatch = (targetBatch?: Batch | null) => {
    const b = targetBatch || lastBatch;
    if (!b) {
      notify('Confirm a batch first (step 4)');
      return;
    }
    if (orders.some((o) => o.b === b.id)) {
      notify('Already requested');
      return;
    }
    if (b.st !== 'Available') {
      notify('Batch is not available');
      return;
    }

    setModal({ type: 'none' });
    setOrders((prev) => [...prev, { b: b.id }]);
    setBatches((prev) =>
      prev.map((item) =>
        item.id === b.id
          ? {
              ...item,
              st: 'Reserved',
              ev: [...item.ev, [nowTimestamp(), 'Requested by GreenCycle Recyclers, pickup created']],
            }
          : item
      )
    );
    setPickups((prev) => [
      ...prev,
      {
        id: `PU-${700 + prev.length}`,
        b: b.id,
        r: `${b.loc} → Oran (GreenCycle)`,
        d: 'Karim Benali',
        v: 'Truck 16 4412 (demo)',
        s: 'Requested',
        i: 0,
      },
    ]);
    notify(`Request sent for ${b.id}. Pickup created`);
  };

  const advancePickup = (pickupId: string) => {
    const stages: Pickup['s'][] = [
      'Requested',
      'Accepted by transporter',
      'In transit',
      'Delivered',
    ];
    const target = pickups.find((p) => p.id === pickupId);
    if (!target || target.i >= 3) return;
    const nextIdx = target.i + 1;
    const nextStatus = stages[nextIdx];

    setPickups((prev) =>
      prev.map((p) => (p.id === pickupId ? { ...p, i: nextIdx, s: nextStatus } : p))
    );
    setBatches((prev) =>
      prev.map((b) =>
        b.id === target.b
          ? {
              ...b,
              st: nextIdx === 3 ? 'Delivered' : b.st,
              ev: [...b.ev, [nowTimestamp(), `Transport: ${nextStatus}`]],
            }
          : b
      )
    );
    notify(`${pickupId}: ${nextStatus}`);
  };

  const verifyBatch = (targetBatch?: Batch | null, customCount?: number, customKg?: number) => {
    const b = targetBatch || lastBatch;
    if (!b) {
      notify('Confirm a batch first');
      return;
    }
    const pickup = pickups.find((p) => p.b === b.id);
    if (!pickup) {
      notify('Request the batch first (step 6)');
      return;
    }
    if (b.act) {
      notify('Already verified');
      return;
    }

    if (pickup.i < 3) {
      setPickups((prev) =>
        prev.map((p) => (p.id === pickup.id ? { ...p, i: 3, s: 'Delivered' } : p))
      );
    }

    const cnt = customCount !== undefined ? customCount : b.cnt - 2;
    const kg = customKg !== undefined ? customKg : Math.round(b.cnt * 9.4);
    if (!kg || kg <= 0) {
      notify('Enter the measured weight in kg');
      return;
    }

    setModal({ type: 'none' });
    setBatches((prev) =>
      prev.map((item) =>
        item.id === b.id
          ? {
              ...item,
              act: { cnt, kg },
              st: 'Verified',
              ev: [
                ...item.ev,
                [
                  nowTimestamp(),
                  `Facility verification: ${cnt} tyres counted, ${kg} kg measured on scale. Difference vs confirmed count: ${cnt - item.cnt}`,
                ],
              ],
            }
          : item
      )
    );
    notify(`Verified ${b.id}: ${kg} kg recorded`);
  };

  const sortRecovery = (batchId?: string) => {
    const b = batchId ? batches.find((x) => x.id === batchId) : lastBatch;
    if (!b || !b.act) {
      notify('Verify and weigh the batch first (step 8)');
      return;
    }
    if (b.st === 'Processed') {
      notify('Already sorted');
      return;
    }

    const kg = b.act.kg;
    const newLots: MaterialLot[] = [
      {
        id: `ML-${200 + lots.length}`,
        type: 'Rubber',
        form: 'Granulate, demo yield',
        qty: `${Math.round(kg * 0.6).toLocaleString()} kg`,
        sup: 'GreenCycle Recyclers',
        loc: 'Oran',
        ev: `Weighed after sorting (demo), source ${b.id}`,
        price: null,
        src: b.id,
      },
      {
        id: `ML-${201 + lots.length}`,
        type: 'Steel',
        form: 'Steel wire, baled',
        qty: `${Math.round(kg * 0.15).toLocaleString()} kg`,
        sup: 'GreenCycle Recyclers',
        loc: 'Oran',
        ev: `Weighed after sorting (demo), source ${b.id}`,
        price: null,
        src: b.id,
      },
    ];

    setLots((prev) => [...newLots, ...prev]);
    setBatches((prev) =>
      prev.map((item) =>
        item.id === b.id
          ? {
              ...item,
              st: 'Processed',
              ev: [
                ...item.ev,
                [
                  nowTimestamp(),
                  'Sorting done: rubber and steel lots listed (demo yield 60% and 15% of measured mass)',
                ],
              ],
            }
          : item
      )
    );
    notify('Recovered rubber and steel listed');
  };

  const submitQuote = (lot: MaterialLot, qtyValue: string) => {
    if (quotes.some((q) => q.lot === lot.id)) {
      notify('Quotation already requested');
      return;
    }
    const qty = `${qtyValue || '1000'} kg`;
    setModal({ type: 'none' });
    setQuotes((prev) => [...prev, { lot: lot.id, qty, src: lot.src }]);
    notify(`Quotation requested for ${lot.id} (${qty})`);
  };

  const handleGuidedStep = (action: string) => {
    switch (action) {
      case 'sample':
        loadSample();
        break;
      case 'run':
        runInspection();
        break;
      case 'corr':
        correctCount();
        break;
      case 'cf':
        confirmInspection();
        break;
      case 'mk':
        if (!lastBatch) {
          notify('Confirm a batch first (step 4)');
          return;
        }
        setSawMarketplace(true);
        navigate('tyres');
        break;
      case 'ord':
        orderBatch(lastBatch);
        break;
      case 'acc': {
        const p = lastBatch && pickups.find((x) => x.b === lastBatch.id);
        if (!p) {
          notify('Request the batch first (step 6)');
          return;
        }
        if (p.i === 0) advancePickup(p.id);
        else notify('Pickup already accepted');
        break;
      }
      case 'ver':
        verifyBatch(lastBatch);
        break;
      case 'sort':
        sortRecovery();
        break;
      case 'qt': {
        const lot = lastBatch && lots.find((l) => l.src === lastBatch.id);
        if (!lot) {
          notify('List recovered materials first (step 9)');
          return;
        }
        submitQuote(lot, '2000');
        break;
      }
    }
  };

  return (
    <>
      {route === 'home' ? (
        <HomePage
          batches={batches}
          lots={lots}
          onNavigate={navigate}
          onSelectTrace={(id) => {
            setSelectedTraceId(id);
            navigate('trace');
          }}
          onStartDemo={toggleDemo}
          onOpenSignIn={() => setModal({ type: 'signin' })}
          onOpenJoin={() => setModal({ type: 'join' })}
          onNotify={notify}
        />
      ) : (
        <DashboardLayout
          activeRoute={route}
          demoMode={demoMode}
          notificationsCount={notes.length}
          onNavigate={navigate}
          onToggleDemo={toggleDemo}
          onOpenNotifications={() => setModal({ type: 'notifications' })}
        >
          {route === 'overview' && (
            <OverviewModule
              batches={batches}
              lots={lots}
              pickups={pickups}
              orders={orders}
              quotes={quotes}
              transactions={INITIAL_TRANSACTIONS}
              activity={activity}
              demoMode={demoMode}
              lastBatch={lastBatch}
              stockyard={stockyard}
              sawMarketplace={sawMarketplace}
              onToggleDemo={toggleDemo}
              onRunStep={handleGuidedStep}
            />
          )}

          {route === 'stockyard' && (
            <StockyardModule
              stockyard={stockyard}
              onLoadSample={loadSample}
              onUploadFile={uploadStockyardFile}
              onRunInspection={runInspection}
              onReset={() => setStockyard({ stage: 0 })}
              onChangeCount={(n) => setStockyard((prev) => ({ ...prev, n }))}
              onConfirm={confirmInspection}
              onViewTrace={(id) => {
                setSelectedTraceId(id);
                navigate('trace');
              }}
              onNavigate={navigate}
            />
          )}

          {route === 'tyres' && (
            <TyreMarketplaceModule
              batches={batches}
              onViewDetails={(batch) => setModal({ type: 'batchDetails', batch })}
              onRequestBatch={(batch) => setModal({ type: 'requestBatch', batch })}
            />
          )}

          {route === 'materials' && (
            <MaterialsMarketplaceModule
              lots={lots}
              quotes={quotes}
              onRequestQuote={(lot) => {
                setQuoteQty('1000');
                setModal({ type: 'requestQuote', lot });
              }}
            />
          )}

          {route === 'recycler' && (
            <RecyclerModule
              orders={orders}
              batches={batches}
              pickups={pickups}
              onVerifyModal={(batch) => {
                setVerifyCount(batch.cnt);
                setVerifyKg('');
                setModal({ type: 'verifyBatch', batch });
              }}
              onSortRecovery={(batchId) => sortRecovery(batchId)}
            />
          )}

          {route === 'logistics' && (
            <LogisticsModule pickups={pickups} onAdvanceStatus={advancePickup} />
          )}

          {route === 'citizen' && (
            <CitizenReportsModule
              onSubmitReport={(loc, d) => {
                if (!loc) {
                  notify('Add a location so the site can be found');
                  return;
                }
                const newReport: DumpReport = {
                  id: `R-${32 + reports.length - 4}`,
                  loc,
                  d,
                  risk: 'Medium',
                  st: 'New',
                };
                setReports((prev) => [newReport, ...prev]);
                notify('Report submitted. It now appears in TyreGuard');
              }}
            />
          )}

          {route === 'guard' && (
            <TyreGuardModule
              reports={reports}
              onChangeStatus={(id, st) => {
                setReports((prev) => prev.map((r) => (r.id === id ? { ...r, st } : r)));
                notify(`${id} is now ${st}`);
              }}
            />
          )}

          {route === 'trace' && (
            <TraceabilityModule
              batches={batches}
              selectedId={selectedTraceId}
              onSelectBatch={setSelectedTraceId}
            />
          )}

          {route === 'settings' && (
            <SettingsModule
              demoMode={demoMode}
              onToggleDemo={toggleDemo}
              onResetAll={() => window.location.reload()}
            />
          )}
        </DashboardLayout>
      )}

      <Modal open={modal.type !== 'none'} onClose={() => setModal({ type: 'none' })}>
        {modal.type === 'signin' && (
          <>
            <h3>Sign in</h3>
            <p className="sm mut">Demo only. There is no real authentication.</p>
            <label>Email</label>
            <input
              type="email"
              value={signInEmail}
              onChange={(e) => setSignInEmail(e.target.value)}
              placeholder="you@company.com"
            />
            <label>Password</label>
            <input
              type="password"
              value={signInPass}
              onChange={(e) => setSignInPass(e.target.value)}
            />
            <p>
              <button
                className="btn"
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  const trimmed = signInEmail.trim();
                  if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
                    notify('Enter a valid email address');
                    return;
                  }
                  setModal({ type: 'none' });
                  notify(`Signed in as ${trimmed} (simulated)`);
                  navigate('overview');
                }}
              >
                Continue to demo
              </button>
            </p>
          </>
        )}

        {modal.type === 'join' && (
          <>
            <h3>Join the ecosystem</h3>
            <p className="sm mut">
              Tell us who you are. Demo only: nothing is sent or stored.
            </p>
            <label>Organization</label>
            <input value={joinOrg} onChange={(e) => setJoinOrg(e.target.value)} />
            <label>Role</label>
            <select value={joinRole} onChange={(e) => setJoinRole(e.target.value)}>
              <option>Tyre generator</option>
              <option>Recycler</option>
              <option>Transport partner</option>
              <option>Industrial buyer</option>
              <option>Other</option>
            </select>
            <label>Email</label>
            <input
              type="email"
              value={joinEmail}
              onChange={(e) => setJoinEmail(e.target.value)}
            />
            <p>
              <button
                className="btn"
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  if (!joinOrg.trim() || !/^\S+@\S+\.\S+$/.test(joinEmail.trim())) {
                    notify('Add your organization and a valid email');
                    return;
                  }
                  setModal({ type: 'none' });
                  notify(`Interest noted for ${joinOrg.trim()} (demo, nothing was sent)`);
                }}
              >
                Send interest
              </button>
            </p>
          </>
        )}

        {modal.type === 'notifications' && (
          <>
            <h3>Notifications</h3>
            {notes.length ? (
              notes.map(([ts, msg], i) => (
                <p key={i} className="sm">
                  <b>{ts}</b> {msg}
                </p>
              ))
            ) : (
              <p className="mut">Nothing yet.</p>
            )}
          </>
        )}

        {modal.type === 'batchDetails' && (
          <>
            <h3>{modal.batch.id}</h3>
            <p className="sm">
              {modal.batch.src}, {modal.batch.loc}
              <br />
              Category: {modal.batch.cat}
              <br />
              Estimated quantity: {modal.batch.cnt} tyres (AI estimate with human review, not
              weighed)
              <br />
              Mean confidence: {modal.batch.conf}%
              <br />
              Inspection: {modal.batch.insp}
              <br />
              Status: {modal.batch.st}
            </p>
          </>
        )}

        {modal.type === 'requestBatch' && (
          <>
            <h3>Request {modal.batch.id}</h3>
            <p>
              Order {modal.batch.cnt} tyres from {modal.batch.sup}, {modal.batch.loc}. A pickup
              request goes to a transporter. The quantity is an estimate and is checked on arrival.
            </p>
            <button className="btn" onClick={() => orderBatch(modal.batch)}>
              Send request
            </button>
          </>
        )}

        {modal.type === 'verifyBatch' && (
          <>
            <h3>Verify {modal.batch.id}</h3>
            <div style={{ marginBottom: '0.6rem' }}>
              <QrCode batchId={modal.batch.id} id="qr" />
            </div>
            <p className="sm mut">
              QR scanned (simulated). Original record loaded: AI estimate {modal.batch.est},
              confirmed {modal.batch.cnt}.
            </p>
            <label>Tyres counted on arrival</label>
            <input
              type="number"
              value={verifyCount}
              onChange={(e) => setVerifyCount(Number(e.target.value))}
            />
            <label>Measured weight from the scale (kg)</label>
            <input
              type="number"
              placeholder="e.g. 420"
              value={verifyKg}
              onChange={(e) => setVerifyKg(e.target.value)}
            />
            <p>
              <button
                className="btn"
                style={{ marginTop: '1rem' }}
                onClick={() => verifyBatch(modal.batch, verifyCount, Number(verifyKg))}
              >
                Save measurements
              </button>
            </p>
          </>
        )}

        {modal.type === 'requestQuote' && (
          <>
            <h3>
              Quotation for {modal.lot.type} {modal.lot.id}
            </h3>
            <p className="sm">
              {modal.lot.qty} available from {modal.lot.sup}.
            </p>
            <label>Quantity wanted (kg)</label>
            <input
              type="number"
              value={quoteQty}
              onChange={(e) => setQuoteQty(e.target.value)}
            />
            <label>Buyer</label>
            <input value={quoteBuyer} onChange={(e) => setQuoteBuyer(e.target.value)} />
            <p>
              <button
                className="btn"
                style={{ marginTop: '1rem' }}
                onClick={() => submitQuote(modal.lot, quoteQty)}
              >
                Send request
              </button>
            </p>
          </>
        )}
      </Modal>

      <Toasts toasts={toasts} />
    </>
  );
};

import { Batch, CollectionPoint, DumpReport, MaterialLot, TyreCategory } from '../types';

export const CATEGORIES: TyreCategory[] = ['Passenger', 'Light truck', 'Truck / bus'];

export const nowTimestamp = (): string =>
  new Date().toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

const makeBatch = (
  id: string,
  src: string,
  loc: string,
  est: number,
  cat: TyreCategory,
  conf: number,
  st: Batch['st']
): Batch => ({
  id,
  src,
  loc,
  est,
  cnt: est,
  cat,
  sup: src,
  insp: 'AI + human review',
  st,
  ph: 3,
  conf,
  ev: [
    ['12 Dec 09:10', 'Photos uploaded (3)'],
    ['12 Dec 09:12', `AI estimate: ${est} tyres (simulated)`],
    ['12 Dec 09:20', 'Reviewed by operator, count unchanged'],
    ['12 Dec 09:21', 'QR batch record generated'],
  ],
});

export const INITIAL_BATCHES: Batch[] = [
  makeBatch('TL-2026-0427', 'Amrane Auto', 'Sétif', 46, 'Passenger', 93, 'Available'),
  makeBatch('TL-2026-0428', 'Benyahia Transport', 'Constantine', 28, 'Truck / bus', 89, 'Available'),
  makeBatch('TL-2026-0429', 'Fleet depot Annaba', 'Annaba', 120, 'Passenger', 91, 'Available'),
  makeBatch('TL-2026-0430', 'Garage Hadjadj', 'Skikda', 64, 'Light truck', 87, 'Available'),
];

export const INITIAL_LOTS: MaterialLot[] = [
  {
    id: 'ML-118',
    type: 'Rubber',
    form: 'Granulate 2–6 mm',
    qty: '8,400 kg',
    sup: 'Ouest Recyclage',
    loc: 'Oran',
    ev: 'Sieve test report (demo)',
    price: '38,000 DZD/t',
  },
  {
    id: 'ML-121',
    type: 'Steel',
    form: 'Steel wire, baled',
    qty: '3,100 kg',
    sup: 'Ouest Recyclage',
    loc: 'Oran',
    ev: 'Magnet separation log',
    price: null,
  },
  {
    id: 'ML-124',
    type: 'Textile',
    form: 'Textile fluff, bagged',
    qty: '1,200 kg',
    sup: 'Est Valorisation',
    loc: 'Annaba',
    ev: 'Bale photos',
    price: null,
  },
];

export const INITIAL_REPORTS: DumpReport[] = [
  { id: 'R-31', loc: 'Oued Seybouse, Annaba', d: 'Roughly 200 tyres dumped beside the riverbank.', risk: 'High', st: 'Under review' },
  { id: 'R-30', loc: 'Zone industrielle, Sétif', d: 'Tyre pile behind warehouse, fire hazard.', risk: 'High', st: 'New' },
  { id: 'R-27', loc: 'RN5, Bordj Bou Arréridj', d: 'Small pile on the road shoulder.', risk: 'Medium', st: 'Assigned' },
  { id: 'R-22', loc: 'Skikda port road', d: 'About 30 tyres near a drain.', risk: 'Low', st: 'Resolved' },
];

export const COLLECTION_POINTS: CollectionPoint[] = [
  { name: 'Centre de tri Sétif', x: 30, y: 40, status: 'Verified' },
  { name: 'Garage partner Constantine', x: 62, y: 25, status: 'Verified' },
  { name: 'Dépôt municipal Annaba', x: 80, y: 60, status: 'To verify' },
  { name: 'Station Skikda', x: 48, y: 72, status: 'Verified' },
  { name: 'Point BBA', x: 18, y: 70, status: 'To verify' },
];

export const INITIAL_TRANSACTIONS: [string, string, string][] = [
  ['TL-2026-0420', 'Sold to GreenCycle', '1,150,000 DZD'],
  ['ML-112', 'Rubber quote accepted', 'Quote Q-8'],
];

export const INITIAL_ACTIVITY: string[] = [
  'Batch TL-2026-0430 listed in Tyre Marketplace',
  'Report R-31 marked Under review',
  'Lot ML-124 added by Est Valorisation',
];

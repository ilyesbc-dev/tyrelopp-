export type RouteId =
  | 'home'
  | 'overview'
  | 'stockyard'
  | 'tyres'
  | 'materials'
  | 'recycler'
  | 'logistics'
  | 'citizen'
  | 'guard'
  | 'trace'
  | 'settings';

export type TyreCategory = 'Passenger' | 'Light truck' | 'Truck / bus';

export interface Batch {
  id: string;
  src: string;
  loc: string;
  est: number;
  cnt: number;
  cat: TyreCategory;
  sup: string;
  insp: string;
  st: 'Available' | 'Reserved' | 'Delivered' | 'Verified' | 'Processed';
  ph: number;
  conf: number;
  ev: [string, string][];
  act?: {
    cnt: number;
    kg: number;
  };
}

export interface MaterialLot {
  id: string;
  type: 'Rubber' | 'Steel' | 'Textile';
  form: string;
  qty: string;
  sup: string;
  loc: string;
  ev: string;
  price: string | null;
  src?: string;
}

export interface DumpReport {
  id: string;
  loc: string;
  d: string;
  risk: 'High' | 'Medium' | 'Low';
  st: 'New' | 'Under review' | 'Assigned' | 'Resolved';
}

export interface Pickup {
  id: string;
  b: string;
  r: string;
  d: string;
  v: string;
  s: 'Requested' | 'Accepted by transporter' | 'In transit' | 'Delivered';
  i: number;
}

export interface Order {
  b: string;
}

export interface Quote {
  lot: string;
  qty: string;
  src?: string;
}

export interface SimulatedTyre {
  x: number;
  y: number;
  r: number;
  c: number;
  f: number;
}

export interface StockyardState {
  stage: 0 | 1 | 2 | 3 | 4;
  sample?: boolean;
  seed?: number;
  img?: HTMLImageElement;
  p?: number;
  est?: number;
  n?: number;
  corr?: boolean;
  T?: SimulatedTyre[];
  b?: Batch;
}

export interface CollectionPoint {
  name: string;
  x: number;
  y: number;
  status: 'Verified' | 'To verify';
}

export interface ToastItem {
  id: number;
  message: string;
}

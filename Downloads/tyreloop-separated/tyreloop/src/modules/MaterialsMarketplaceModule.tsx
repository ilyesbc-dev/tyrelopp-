import React, { useState } from 'react';
import { MaterialLot, Quote } from '../types';

interface MaterialsMarketplaceModuleProps {
  lots: MaterialLot[];
  quotes: Quote[];
  onRequestQuote: (lot: MaterialLot) => void;
}

export const MaterialsMarketplaceModule: React.FC<MaterialsMarketplaceModuleProps> = ({
  lots,
  quotes,
  onRequestQuote,
}) => {
  const [filter, setFilter] = useState<'All' | 'Rubber' | 'Steel' | 'Textile'>('All');
  const filtered = lots.filter((l) => filter === 'All' || l.type === filter);

  return (
    <>
      <div className="seg">
        {(['All', 'Rubber', 'Steel', 'Textile'] as const).map((m) => (
          <button
            key={m}
            className={`btn s${m === filter ? '' : ' o'}`}
            onClick={() => setFilter(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid g3">
        {filtered.map((lot) => {
          const requested = quotes.some((q) => q.lot === lot.id);
          return (
            <div key={lot.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <b>{lot.type}</b>
                <span className={`chip${requested ? ' w' : ''}`}>
                  {requested ? 'Quotation requested' : lot.price ? 'Priced' : 'On quotation'}
                </span>
              </div>
              <p style={{ margin: '0.3rem 0' }}>
                <b style={{ fontSize: '1.3rem' }}>{lot.qty}</b>
              </p>
              <p className="sm">
                {lot.form}
                <br />
                {lot.sup}, {lot.loc}
                <br />
                Evidence: {lot.ev}
                <br />
                Price: {lot.price || 'quotation only'}
              </p>
              <button
                className="btn s"
                disabled={requested}
                onClick={() => onRequestQuote(lot)}
              >
                Request quotation
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
};

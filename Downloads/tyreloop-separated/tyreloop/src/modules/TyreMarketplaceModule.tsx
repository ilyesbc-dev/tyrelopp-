import React, { useState } from 'react';
import { CATEGORIES } from '../data/initialState';
import { Batch } from '../types';

interface TyreMarketplaceModuleProps {
  batches: Batch[];
  onViewDetails: (batch: Batch) => void;
  onRequestBatch: (batch: Batch) => void;
}

export const TyreMarketplaceModule: React.FC<TyreMarketplaceModuleProps> = ({
  batches,
  onViewDetails,
  onRequestBatch,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = batches.filter(
    (b) =>
      (category === 'All' || b.cat === category) &&
      (b.id + b.loc + b.sup).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        <input
          placeholder="Search batch, location or supplier"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ maxWidth: '320px' }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ maxWidth: '200px' }}
        >
          {['All', ...CATEGORIES].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid g3" style={{ marginTop: '1rem' }}>
        {filtered.length ? (
          filtered.map((b) => (
            <div key={b.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <b>{b.id}</b>
                <span className={`chip${b.st === 'Available' ? '' : ' w'}`}>{b.st}</span>
              </div>
              <p className="sm mut" style={{ margin: '0.3rem 0' }}>
                {b.loc} · {b.sup}
              </p>
              <p style={{ margin: '0.3rem 0' }}>
                <b style={{ fontSize: '1.4rem' }}>{b.cnt}</b> tyres (estimate)
              </p>
              <p className="sm">
                {b.cat} · {b.insp} · {b.conf}% mean confidence
              </p>
              <button className="btn o s" onClick={() => onViewDetails(b)}>
                Details
              </button>{' '}
              <button
                className="btn s"
                disabled={b.st !== 'Available'}
                onClick={() => onRequestBatch(b)}
              >
                Request batch
              </button>
            </div>
          ))
        ) : (
          <p className="mut">No batch matches. Clear the search or choose All.</p>
        )}
      </div>
    </>
  );
};

import React from 'react';
import { Batch, Order, Pickup } from '../types';

interface RecyclerModuleProps {
  orders: Order[];
  batches: Batch[];
  pickups: Pickup[];
  onVerifyModal: (batch: Batch) => void;
  onSortRecovery: (batchId: string) => void;
}

export const RecyclerModule: React.FC<RecyclerModuleProps> = ({
  orders,
  batches,
  pickups,
  onVerifyModal,
  onSortRecovery,
}) => {
  const incoming = orders
    .map((o) => ({
      order: o,
      batch: batches.find((b) => b.id === o.b),
      pickup: pickups.find((p) => p.b === o.b),
    }))
    .filter((item): item is { order: Order; batch: Batch; pickup: Pickup } => !!item.batch && !!item.pickup);

  return (
    <>
      <div className="note">
        Estimated count and measured mass are stored separately. Mass only counts once it is
        recorded from a scale.
      </div>
      <div className="card tw" style={{ marginTop: '1rem' }}>
        <h3>Incoming batches</h3>
        {incoming.length ? (
          <table>
            <thead>
              <tr>
                <th>Batch</th>
                <th>Estimated</th>
                <th>Actual</th>
                <th>Delivery</th>
                <th>Sorting</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {incoming.map(({ batch, pickup }) => (
                <tr key={batch.id}>
                  <td>{batch.id}</td>
                  <td>{batch.cnt} tyres</td>
                  <td>
                    {batch.act ? `${batch.act.cnt} tyres, ${batch.act.kg} kg` : 'Not weighed'}
                  </td>
                  <td>{pickup.s}</td>
                  <td>
                    {batch.st === 'Processed' ? (
                      <span className="chip">Recovered</span>
                    ) : batch.act ? (
                      <span className="chip w">Ready to sort</span>
                    ) : (
                      '–'
                    )}
                  </td>
                  <td>
                    {batch.act ? (
                      batch.st === 'Processed' ? null : (
                        <button className="btn s" onClick={() => onSortRecovery(batch.id)}>
                          Sort and log recovery
                        </button>
                      )
                    ) : (
                      <button
                        className="btn s"
                        disabled={pickup.i < 3}
                        title={pickup.i < 3 ? 'Available after delivery' : undefined}
                        onClick={() => onVerifyModal(batch)}
                      >
                        Scan QR and verify
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="mut">No incoming batches. Request one in the Tyre Marketplace.</p>
        )}
      </div>
    </>
  );
};

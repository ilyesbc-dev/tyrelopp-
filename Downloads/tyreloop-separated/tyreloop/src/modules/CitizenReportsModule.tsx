import React, { useState } from 'react';
import { COLLECTION_POINTS } from '../data/initialState';

interface CitizenReportsModuleProps {
  onSubmitReport: (location: string, description: string) => void;
}

export const CitizenReportsModule: React.FC<CitizenReportsModuleProps> = ({
  onSubmitReport,
}) => {
  const [selectedPoint, setSelectedPoint] = useState(0);
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const activePoint = COLLECTION_POINTS[selectedPoint];

  const handleSubmit = () => {
    const trimmed = location.trim();
    if (!trimmed) {
      onSubmitReport('', '');
      return;
    }
    onSubmitReport(trimmed, description.trim() || 'No description');
    setLocation('');
    setDescription('');
    setPreviewUrl(null);
  };

  return (
    <>
      <div className="grid g2">
        <div className="card">
          <h3>Report illegal dumping</h3>
          <label>Photograph</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setPreviewUrl(URL.createObjectURL(file));
            }}
          />
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Uploaded dumping preview"
              style={{ maxWidth: '100%', borderRadius: '6px', marginTop: '0.5rem' }}
            />
          )}
          <label>Location</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Road, town or landmark"
          />
          <label>Description</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="How many tyres, what is nearby"
          />
          <p>
            <button className="btn" style={{ marginTop: '0.8rem' }} onClick={handleSubmit}>
              Submit report
            </button>
          </p>
        </div>

        <div className="card">
          <h3>Collection points</h3>
          <div className="map">
            {COLLECTION_POINTS.map((point, idx) => (
              <button
                key={point.name}
                className={`pin${idx === selectedPoint ? ' on' : ''}`}
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
                onClick={() => setSelectedPoint(idx)}
                aria-label={point.name}
              />
            ))}
          </div>
          <p style={{ marginTop: '0.7rem' }}>
            <b>{activePoint.name}</b>{' '}
            <span className={`chip${activePoint.status === 'Verified' ? '' : ' w'}`}>
              {activePoint.status}
            </span>
          </p>
          <p className="sm mut">
            Illustrative map. A listed site is not automatically a public drop-off point; check
            acceptance before you go.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>Your impact</h3>
        <p className="mut" style={{ margin: 0 }}>
          Demo: 3 reports submitted, 2 resolved, about 210 tyres recovered.
        </p>
      </div>
    </>
  );
};

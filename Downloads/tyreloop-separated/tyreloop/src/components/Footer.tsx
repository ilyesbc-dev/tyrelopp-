import React, { useState } from 'react';
import { Logo } from './Logo';
import { RouteId } from '../types';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onScrollTo: (sectionId: string) => void;
  onOpenSignIn: () => void;
  onNotify: (msg: string) => void;
}

const SOCIALS = [
  {
    name: 'LinkedIn',
    path: 'M4 9h4v11H4zM6 3.5a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4zM10 9h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.6 0 4.4 2.3 4.4 5.4V20h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.2 1.4-2.2 2.8V20h-4z',
    fill: true,
  },
  {
    name: 'X',
    path: 'M4 4l16 16M20 4L4 20',
    fill: false,
  },
  {
    name: 'Instagram',
    custom: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </>
    ),
  },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onScrollTo,
  onOpenSignIn,
  onNotify,
}) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (/^\S+@\S+\.\S+$/.test(trimmed)) {
      setStatus('Subscribed (demo). Nothing was stored.');
      setEmail('');
    } else {
      setStatus('Enter a valid email address.');
    }
  };

  return (
    <footer className="ft" id="contact">
      <div className="fc4">
        <div>
          <Logo light onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          <p className="sm" style={{ marginTop: '0.9rem', maxWidth: '26em', color: '#b4d0c1' }}>
            Turning Waste Into Opportunity. An intelligent circular-economy platform for end-of-life tyre recovery.
          </p>
          <div className="soc">
            {SOCIALS.map((s) => (
              <button
                key={s.name}
                onClick={() => onNotify(`${s.name} link placeholder: add your profile URL`)}
                aria-label={s.name}
              >
                <svg viewBox="0 0 24 24">
                  {s.custom ? (
                    s.custom
                  ) : (
                    <path
                      d={s.path}
                      fill={s.fill ? 'currentColor' : 'none'}
                      stroke={s.fill ? 'none' : 'currentColor'}
                      strokeWidth={s.fill ? undefined : 2}
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3>Platform</h3>
          {(
            [
              ['Stockyard AI', 'stockyard'],
              ['Tyre Marketplace', 'tyres'],
              ['Recycler Operations', 'recycler'],
              ['Logistics', 'logistics'],
              ['Materials Marketplace', 'materials'],
              ['TyreGuard', 'guard'],
            ] as [string, RouteId][]
          ).map(([label, route]) => (
            <button key={route} className="lk" onClick={() => onNavigate(route)}>
              {label}
            </button>
          ))}
        </div>

        <div>
          <h3>Company</h3>
          <button className="lk" onClick={() => onScrollTo('about')}>About Us</button>
          <button className="lk" onClick={() => onScrollTo('how')}>How It Works</button>
          <button className="lk" onClick={() => onNavigate('trace')}>Traceability</button>
          <button className="lk" onClick={onOpenSignIn}>Sign In</button>
          <h3 style={{ marginTop: '1.4rem' }}>Contact</h3>
          <p className="sm" style={{ margin: 0, color: '#b4d0c1', lineHeight: 1.7 }}>
            Email: contact@tyreloop.placeholder
            <br />
            Phone: +213 (0) 00 00 00 00
            <br />
            Location: Pilot City Placeholder
          </p>
        </div>

        <div>
          <h3>Newsletter</h3>
          <p className="sm" style={{ color: '#b4d0c1' }}>
            Product updates from the TyreLoop team. Simulated demo form—no data is stored.
          </p>
          <form className="nlf" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              aria-label="Email"
            />
            <button className="btn" type="submit">Subscribe</button>
          </form>
          {status && (
            <p className="sm" style={{ marginTop: '0.6rem', color: 'var(--lime)' }}>
              {status}
            </p>
          )}
        </div>
      </div>

      <div className="cp">© 2026 TyreLoop. Hackathon prototype with demonstration data.</div>
    </footer>
  );
};

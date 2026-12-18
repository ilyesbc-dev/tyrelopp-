import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { RouteId } from '../types';

interface NavbarProps {
  onNavigate: (route: RouteId) => void;
  onScrollTo: (sectionId: string) => void;
  onOpenSignIn: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onScrollTo,
  onOpenSignIn,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSection = (id: string) => {
    setMobileOpen(false);
    onScrollTo(id);
  };

  return (
    <div className={`nav${scrolled ? ' sc' : ''}${mobileOpen ? ' open' : ''}`}>
      <Logo onClick={scrollTop} light />

      <nav className="nl" aria-label="Main">
        <button className="lk" onClick={scrollTop}>Home</button>
        <button className="lk" onClick={() => handleSection('platform')}>Platform</button>
        <button className="lk" onClick={() => handleSection('how')}>How It Works</button>
        <button className="lk" onClick={() => handleSection('mkts')}>Marketplaces</button>
        <button className="lk" onClick={() => handleSection('about')}>About Us</button>
        <button className="lk" onClick={() => handleSection('contact')}>Contact</button>
      </nav>

      <span className="nr">
        <button className="si" onClick={() => { setMobileOpen(false); onOpenSignIn(); }}>
          Sign In
        </button>
        <button className="btn" onClick={() => { setMobileOpen(false); onNavigate('overview'); }}>
          Explore Platform
        </button>
        <button
          className="hb"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </span>

      <div className="mm">
        <button className="lk" onClick={scrollTop}>Home</button>
        <button className="lk" onClick={() => handleSection('platform')}>Platform</button>
        <button className="lk" onClick={() => handleSection('how')}>How It Works</button>
        <button className="lk" onClick={() => handleSection('mkts')}>Marketplaces</button>
        <button className="lk" onClick={() => handleSection('about')}>About Us</button>
        <button className="lk" onClick={() => handleSection('contact')}>Contact</button>
        <button className="lk" onClick={() => { setMobileOpen(false); onOpenSignIn(); }}>
          Sign In
        </button>
        <button
          className="btn"
          style={{ marginTop: '0.8rem' }}
          onClick={() => { setMobileOpen(false); onNavigate('overview'); }}
        >
          Explore Platform
        </button>
      </div>
    </div>
  );
};

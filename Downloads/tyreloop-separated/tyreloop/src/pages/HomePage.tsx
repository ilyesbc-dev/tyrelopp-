import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  CircleDot,
  Cog,
  Layers,
  ScanLine,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Batch, MaterialLot, RouteId } from '../types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { QrCode } from '../components/QrCode';

interface HomePageProps {
  batches: Batch[];
  lots: MaterialLot[];
  onNavigate: (route: RouteId) => void;
  onSelectTrace: (batchId: string) => void;
  onStartDemo: () => void;
  onOpenSignIn: () => void;
  onOpenJoin: () => void;
  onNotify: (msg: string) => void;
}

const PLATFORM_MODULES: {
  title: string;
  desc: string;
  route: RouteId;
  tag: string;
  icon: React.ReactNode;
}[] = [
  {
    title: 'Stockyard AI',
    desc: 'AI-assisted tyre detection, counting, classification and QR batch generation.',
    route: 'stockyard',
    tag: 'Module 01',
    icon: <ScanLine size={24} />,
  },
  {
    title: 'Tyre Marketplace',
    desc: 'Connect tyre generators with authorized recycling facilities.',
    route: 'tyres',
    tag: 'Module 02',
    icon: <CircleDot size={24} />,
  },
  {
    title: 'Recycler Operations',
    desc: 'Verify incoming batches, record measurements and manage recovery.',
    route: 'recycler',
    tag: 'Module 03',
    icon: <Cog size={24} />,
  },
  {
    title: 'Logistics',
    desc: 'Coordinate pickups, transportation and delivery tracking.',
    route: 'logistics',
    tag: 'Module 04',
    icon: <Truck size={24} />,
  },
  {
    title: 'Materials Marketplace',
    desc: 'Connect recovered rubber, steel and textile suppliers with industrial buyers.',
    route: 'materials',
    tag: 'Module 05',
    icon: <Layers size={24} />,
  },
  {
    title: 'TyreGuard',
    desc: 'Monitor environmental risks and reported illegal dumping sites.',
    route: 'guard',
    tag: 'Module 06',
    icon: <ShieldCheck size={24} />,
  },
];

const HOW_STAGES = [
  {
    step: '01',
    title: 'Collect',
    desc: 'Garages, fleets and stockyards register end-of-life tyres.',
    img: '/assets/images/how-collect.jpg',
    alt: 'Organized fleet stockyard with stacked end-of-life tyres',
  },
  {
    step: '02',
    title: 'Inspect',
    desc: 'AI-assisted inspection estimates tyre counts and classifies batches, with human review.',
    img: '/assets/images/how-inspect.jpg',
    alt: 'Inspector using a rugged tablet to photograph and count tyres',
  },
  {
    step: '03',
    title: 'Recover',
    desc: 'Authorized recyclers verify, sort and process tyre batches.',
    img: '/assets/images/how-recover.jpg',
    alt: 'Industrial tyre shredding and conveyor recovery line',
  },
  {
    step: '04',
    title: 'Reuse',
    desc: 'Recovered rubber, steel and textile enter the industrial marketplace.',
    img: '/assets/images/how-reuse.jpg',
    alt: 'Recovered rubber granulate and baled steel wire in warehouse',
  },
];

const BATCH_IMAGES = [
  '/assets/images/how-collect.jpg',
  '/assets/images/how-inspect.jpg',
  '/assets/images/hero-facility.jpg',
];

const LOT_IMAGES = [
  '/assets/images/how-reuse.jpg',
  '/assets/images/how-recover.jpg',
  '/assets/images/how-reuse.jpg',
];

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export const HomePage: React.FC<HomePageProps> = ({
  batches,
  lots,
  onNavigate,
  onSelectTrace,
  onStartDemo,
  onOpenSignIn,
  onOpenJoin,
  onNotify,
}) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar
        onNavigate={onNavigate}
        onScrollTo={scrollToSection}
        onOpenSignIn={onOpenSignIn}
      />

      {/* SECTION 2 — HERO */}
      <header className="hz">
        <div className="hero-bg">
          <img
            className="hero-img"
            src="/assets/images/hero-facility.jpg"
            alt="Modern end-of-life tyre recycling and recovery facility"
          />
        </div>
        <div className="ov2" />

        <div className="hc">
          <motion.span
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <i />
            Circular Tyre Recovery Platform
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            Give Every Used Tyre
            <br />a Second Life.
          </motion.h1>

          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            From waste tyres to valuable resources. TyreLoop connects generators, recyclers and
            industries through intelligent recovery, digital traceability and circular marketplaces.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            <button className="cta" onClick={() => onNavigate('overview')}>
              Explore the Platform <ArrowRight size={18} />
            </button>
            <button className="cta g" onClick={() => scrollToSection('how')}>
              Discover How It Works
            </button>
          </motion.div>

          <motion.div
            className="tr"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.45 }}
          >
            <i />
            <span>Building a smarter circular economy.</span>
            <button onClick={onStartDemo}>Start guided demo</button>
          </motion.div>
        </div>

        <span className="scrl" aria-hidden="true" />
      </header>

      {/* SECTION 3 — IMPACT STATISTICS */}
      <div className="wrap stats">
        <div className="grid g4">
          {[
            { n: 12480, label: 'Tyres Recovered', suffix: '' },
            { n: 214, label: 'Active Recovery Batches', suffix: '' },
            { n: 96, label: 'Recovered Materials', suffix: ' t' },
            { n: 48, label: 'Connected Partners', suffix: '' },
          ].map((stat, i) => (
            <motion.div key={stat.label} className="card kpi" {...revealProps(i * 0.06)}>
              <AnimatedCounter target={stat.n} suffix={stat.suffix} />
              {stat.label}
            </motion.div>
          ))}
        </div>
        <p className="stats-note">
          Demo data for prototype illustration. No real partners or volumes are claimed.
        </p>
      </div>

      {/* SECTION 4 — OUR PLATFORM */}
      <section className="sec wrap" id="platform">
        <div className="hd">
          <span className="lab">Our Platform</span>
          <h2>One Platform. A Complete Recovery Ecosystem.</h2>
          <p className="sub">
            Everything needed to connect waste tyre collection, intelligent inspection, recycling and
            material recovery.
          </p>
        </div>

        <div className="grid g3">
          {PLATFORM_MODULES.map((mod, i) => (
            <motion.article
              key={mod.route}
              className="svc"
              onClick={() => onNavigate(mod.route)}
              {...revealProps((i % 3) * 0.07)}
            >
              <div className="svc-head">
                <div className="svc-icon">{mod.icon}</div>
                <span className="svc-tag">{mod.tag}</span>
              </div>
              <h3>{mod.title}</h3>
              <p>{mod.desc}</p>
              <div className="svc-foot">
                <span>Open module</span>
                <button
                  className="go"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(mod.route);
                  }}
                  aria-label={`Explore ${mod.title}`}
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* SECTION 5 — HOW IT WORKS */}
      <section className="sec wrap" id="how" style={{ paddingTop: '1rem' }}>
        <div className="hd">
          <span className="lab">How It Works</span>
          <h2>From Used Tyre to Usable Material</h2>
          <p className="sub">
            Four coordinated stages transform dispersed end-of-life tyres into verified industrial
            feedstock.
          </p>
        </div>

        <div className="hw4">
          {HOW_STAGES.map((stage, i) => (
            <motion.article key={stage.step} className="hp" {...revealProps(i * 0.07)}>
              <div className="im">
                <img src={stage.img} alt={stage.alt} />
                <span className="nm">{stage.step}</span>
              </div>
              <div className="tx">
                <h3>{stage.title}</h3>
                <p>{stage.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* SECTION 6 — INTELLIGENT TRACEABILITY */}
      <section className="sec wrap" style={{ paddingTop: '1rem' }}>
        <div className="split">
          <motion.div className="tv" {...revealProps(0)}>
            <img
              className="tv-photo"
              src="/assets/images/trace-qr.jpg"
              alt="QR-coded tyre batch tag inspected in stockyard"
            />
            <div className="tv-scrim" />
            <div className="rec2">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                <QrCode batchId="TL-2026-0427" size={72} id="tq" />
                <div>
                  <b style={{ fontFamily: 'var(--disp)', fontSize: '1.15rem', color: 'var(--ink)' }}>
                    TL-2026-0427
                  </b>
                  <br />
                  <span className="sm mut">Demo batch record</span>
                </div>
              </div>
              <div className="r">
                <span>Source</span>
                <b>Amrane Auto, Sétif</b>
              </div>
              <div className="r">
                <span>AI estimate</span>
                <b>46 tyres</b>
              </div>
              <div className="r">
                <span>Operator review</span>
                <b>Confirmed</b>
              </div>
              <div className="r">
                <span>Measured mass</span>
                <b>Recorded on scale</b>
              </div>
              <div className="r" style={{ border: 0 }}>
                <span>Status</span>
                <span className="chip">Verified</span>
              </div>
            </div>
          </motion.div>

          <motion.div {...revealProps(0.1)}>
            <span
              className="lab"
              style={{
                color: 'var(--e)',
                fontWeight: 700,
                fontSize: '0.8rem',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
              }}
            >
              Intelligent Traceability
            </span>
            <h2 style={{ marginTop: '0.4rem' }}>
              Every Batch Has a Story. Every Step Is Traceable.
            </h2>
            <p className="mut">
              Each batch receives a unique QR code that carries its complete audit trail from the
              point of collection to recovered industrial material.
            </p>
            <ul className="chk">
              <li>Unique QR-linked batch identification</li>
              <li>Original source and photographs</li>
              <li>AI inspection results</li>
              <li>Human verification</li>
              <li>Transport history</li>
              <li>Actual measured weight, kept apart from estimates</li>
              <li>Recovery outputs</li>
            </ul>
            <button className="cta" onClick={() => onSelectTrace('TL-2026-0427')}>
              Explore Traceability <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 7A — MARKETPLACE 1: END-OF-LIFE TYRES */}
      <section className="sec" id="mkts" style={{ background: 'var(--bg)' }}>
        <div className="wrap">
          <div className="hd">
            <span className="lab">Circular Marketplaces</span>
            <h2>End-of-Life Tyres</h2>
            <p className="sub">
              Tyre generators list inspected batches. Authorized recycling facilities browse and
              request them.
            </p>
          </div>

          <div className="grid g3">
            {batches.slice(0, 3).map((b, i) => (
              <motion.article
                key={b.id}
                className="pc"
                onClick={() => onNavigate('tyres')}
                {...revealProps(i * 0.07)}
              >
                <div className="pt">
                  <img src={BATCH_IMAGES[i % BATCH_IMAGES.length]} alt={`Tyre batch ${b.id}`} />
                  <span className="pc-badge">{b.cat}</span>
                </div>
                <div className="pb2">
                  <div className="row">
                    <b style={{ color: 'var(--ink)' }}>{b.id}</b>
                    <span className="chip">{b.st}</span>
                  </div>
                  <p>
                    {b.loc} · {b.sup}
                  </p>
                  <div className="row">
                    <span>
                      <b>{b.cnt}</b> tyres (estimate)
                    </span>
                    <span className="sm mut">{b.conf}% confidence</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: '2.2rem' }}>
            <button className="cta" onClick={() => onNavigate('tyres')}>
              Explore Tyre Marketplace <ArrowRight size={18} />
            </button>
          </p>
        </div>
      </section>

      {/* SECTION 7B — MARKETPLACE 2: RECOVERED MATERIALS */}
      <section className="sec mkd">
        <div className="wrap">
          <div className="hd">
            <span className="lab">Circular Marketplaces</span>
            <h2>Recovered Materials</h2>
            <p className="sub">
              Recycling facilities publish recovered rubber, steel and textile lots. Industrial
              buyers request quotations.
            </p>
          </div>

          <div className="grid g3">
            {lots.slice(0, 3).map((l, i) => (
              <motion.article
                key={l.id}
                className="pc"
                onClick={() => onNavigate('materials')}
                {...revealProps(i * 0.07)}
              >
                <div className="pt">
                  <img src={LOT_IMAGES[i % LOT_IMAGES.length]} alt={`${l.type} recovered material`} />
                  <span className="pc-badge">{l.type}</span>
                </div>
                <div className="pb2" style={{ color: 'var(--ink)' }}>
                  <div className="row">
                    <b>
                      {l.id} · {l.type}
                    </b>
                    <span className={`chip${l.price ? '' : ' w'}`}>
                      {l.price ? 'Priced' : 'On quotation'}
                    </span>
                  </div>
                  <p>
                    {l.form} · {l.sup}, {l.loc}
                  </p>
                  <div className="row">
                    <span>
                      <b>{l.qty}</b>
                    </span>
                    <span className="sm mut">{l.ev}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: '2.2rem' }}>
            <button className="cta" onClick={() => onNavigate('materials')}>
              Explore Materials Marketplace <ArrowRight size={18} />
            </button>
          </p>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="sec wrap" id="about">
        <div className="ab">
          <motion.div {...revealProps(0)}>
            <span
              className="lab"
              style={{
                color: 'var(--e)',
                fontWeight: 700,
                fontSize: '0.8rem',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
              }}
            >
              About Us
            </span>
            <h2 style={{ marginTop: '0.4rem' }}>
              An intelligent circular economy for end-of-life tyres.
            </h2>
          </motion.div>
          <motion.div {...revealProps(0.1)}>
            <p className="mut">
              TyreLoop is a circular-economy platform connecting tyre generators, recyclers,
              transport partners and industrial buyers to transform end-of-life tyres into valuable
              recovered materials.
            </p>
            <p className="mut" style={{ marginBottom: 0 }}>
              The platform supports inspection decisions and records chain-of-custody transactions.
              Authorized partners handle physical waste operations, and actual weights are recorded
              from certified scales rather than estimates.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8 — FINAL CTA */}
      <section className="fin">
        <i className="rg" aria-hidden="true" />
        <h2>Let's Turn Today's Waste Into Tomorrow's Resources.</h2>
        <p>Join a smarter recovery ecosystem connecting people, technology and industry.</p>
        <p
          style={{
            marginTop: '2.2rem',
            display: 'flex',
            gap: '0.9rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button className="cta" onClick={() => onNavigate('overview')}>
            Explore TyreLoop <ArrowRight size={18} />
          </button>
          <button className="cta g" onClick={onOpenJoin}>
            Join the Ecosystem
          </button>
        </p>
      </section>

      {/* SECTION 9 — FOOTER */}
      <Footer
        onNavigate={onNavigate}
        onScrollTo={scrollToSection}
        onOpenSignIn={onOpenSignIn}
        onNotify={onNotify}
      />

      <button
        className={`up${showTop ? ' show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
};

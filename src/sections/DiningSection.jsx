import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { DINING_VENUES, DINING_STATS } from '../data/content';
import { ArrowRight, Utensils } from 'lucide-react';

const VENUE_COLORS = [
  'linear-gradient(135deg, #1a0a00, #2d1500)',
  'linear-gradient(135deg, #0a0a1a, #15152d)',
  'linear-gradient(135deg, #0a1a0a, #152d15)',
  'linear-gradient(135deg, #1a1a0a, #2d2d15)',
  'linear-gradient(135deg, #1a0a1a, #2d152d)',
  'linear-gradient(135deg, #0a1a1a, #152d2d)',
];

const VENUE_ICONS = ['🍝', '🍣', '🥘', '🍔', '🥟', '🇮🇹'];

export default function DiningSection({ scrollTo }) {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="dining" style={{ background: '#0A0A0A', padding: '8rem 0' }}>
      <div className="container-max" style={{ padding: '0 2rem' }}>
        {/* Header */}
        <div className="two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start', marginBottom: '5rem' }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Dining & Lifestyle</span>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Food as a<br />
              <span className="gradient-text-gold">Destination</span>
            </h2>
            <div className="divider-gold" style={{ marginBottom: '1.5rem' }} />
            <p style={{ color: 'rgba(245,245,240,0.6)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              100+ dining concepts across every category — from Michelin-starred fine dining to artisan food halls, from global fast casual to celebrity chef concepts. Food isn't an afterthought here. It's a reason to visit.
            </p>
            <p style={{ color: 'rgba(245,245,240,0.6)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              Our F&B mix generates $180M in annual revenue and extends average dwell time to 4.2 hours — creating more opportunities for every tenant in the property.
            </p>
            <button onClick={() => scrollTo('leasing')} className="cta-secondary">
              F&B Leasing Opportunities
              <ArrowRight size={16} />
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(201,168,76,0.1)' }}
          >
            {DINING_STATS.map((stat, i) => (
              <div key={i} style={{ padding: '2.5rem 2rem', background: '#0A0A0A', textAlign: 'center' }}>
                <div style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: '2.5rem',
                  fontWeight: 700,
                  color: '#C9A84C',
                  marginBottom: '0.5rem',
                  lineHeight: 1,
                }}>{stat.value}</div>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.4)' }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Venue Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'rgba(201,168,76,0.06)',
        }}>
          {DINING_VENUES.map((venue, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i }}
              className="card-hover"
              style={{
                background: VENUE_COLORS[i],
                padding: '2.5rem 2rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                minHeight: '200px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{VENUE_ICONS[i]}</div>
              <div style={{
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                marginBottom: '0.5rem',
              }}>
                {venue.type}
              </div>
              <div style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#F5F5F0',
                marginBottom: '0.5rem',
              }}>
                {venue.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(245,245,240,0.5)', lineHeight: 1.5 }}>
                {venue.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          style={{
            marginTop: '4rem',
            padding: '3rem',
            background: 'rgba(201,168,76,0.04)',
            border: '1px solid rgba(201,168,76,0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <Utensils size={18} style={{ color: '#C9A84C' }} />
              <span className="section-label">F&B Partnership Opportunity</span>
            </div>
            <p style={{ color: 'rgba(245,245,240,0.7)', fontSize: '1rem', fontWeight: 500 }}>
              Join the most dynamic dining destination in the Northeast. Limited F&B positions available.
            </p>
          </div>
          <button onClick={() => scrollTo('contact')} className="cta-primary">
            Inquire Now
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

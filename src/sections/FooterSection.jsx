import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { NAV_SECTIONS } from '../data/content';

export default function FooterSection({ scrollTo }) {
  const { ref, inView } = useInView(0.1);

  return (
    <footer
      ref={ref}
      style={{
        background: '#050505',
        borderTop: '1px solid rgba(201,168,76,0.1)',
        padding: '4rem 2rem 2rem',
      }}
    >
      <div className="container-max">
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.3rem', fontWeight: 700, color: '#F5F5F0', letterSpacing: '0.05em', lineHeight: 1 }}>AMERICAN</div>
              <div style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.3rem', fontWeight: 700, color: '#C9A84C', letterSpacing: '0.05em', lineHeight: 1 }}>DREAM</div>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'rgba(245,245,240,0.35)', lineHeight: 1.7, maxWidth: '260px', marginBottom: '1.5rem' }}>
              The world's most extraordinary destination. 3.5 million square feet of retail, entertainment, dining, and experiences.
            </p>
            <div style={{ fontSize: '0.7rem', color: 'rgba(245,245,240,0.25)', letterSpacing: '0.05em' }}>
              1 American Dream Way<br />
              East Rutherford, NJ 07073
            </div>
          </motion.div>

          {/* Explore */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '1.25rem' }}>
              Explore
            </div>
            {NAV_SECTIONS.slice(1, 6).map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{
                  display: 'block',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  color: 'rgba(245,245,240,0.4)',
                  padding: '0.3rem 0',
                  textAlign: 'left',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => e.target.style.color = '#C9A84C'}
                onMouseLeave={e => e.target.style.color = 'rgba(245,245,240,0.4)'}
              >
                {s.label}
              </button>
            ))}
          </motion.div>

          {/* Business */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '1.25rem' }}>
              Business
            </div>
            {NAV_SECTIONS.slice(6).map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{
                  display: 'block',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  color: 'rgba(245,245,240,0.4)',
                  padding: '0.3rem 0',
                  textAlign: 'left',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => e.target.style.color = '#C9A84C'}
                onMouseLeave={e => e.target.style.color = 'rgba(245,245,240,0.4)'}
              >
                {s.label}
              </button>
            ))}
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '1.25rem' }}>
              Contact
            </div>
            {[
              { label: 'Leasing', email: 'leasing@americandream.com' },
              { label: 'Partnerships', email: 'partnerships@americandream.com' },
              { label: 'Events', email: 'events@americandream.com' },
            ].map((c) => (
              <div key={c.label} style={{ marginBottom: '0.875rem' }}>
                <div style={{ fontSize: '0.65rem', color: 'rgba(245,245,240,0.25)', marginBottom: '0.15rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{c.label}</div>
                <a href={`mailto:${c.email}`} style={{ fontSize: '0.75rem', color: 'rgba(245,245,240,0.45)', textDecoration: 'none', transition: 'color 0.2s ease' }}
                  onMouseEnter={e => e.target.style.color = '#C9A84C'}
                  onMouseLeave={e => e.target.style.color = 'rgba(245,245,240,0.45)'}
                >
                  {c.email}
                </a>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <span style={{ fontSize: '0.7rem', color: 'rgba(245,245,240,0.2)' }}>
            © 2025 American Dream. All rights reserved. This is a sales presentation deck.
          </span>
          <span style={{ fontSize: '0.7rem', color: 'rgba(245,245,240,0.2)' }}>
            Confidential — For Prospective Partners Only
          </span>
        </div>
      </div>
    </footer>
  );
}

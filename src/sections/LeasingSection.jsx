import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { LEASING_PATHS } from '../data/content';
import { ArrowRight } from 'lucide-react';

export default function LeasingSection({ scrollTo }) {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="leasing" style={{ background: '#0A0A0A', padding: '8rem 0' }}>
      <div className="container-max" style={{ padding: '0 2rem' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '5rem' }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Leasing Paths</span>
          <h2 className="section-title" style={{ marginBottom: '1.5rem', maxWidth: '700px' }}>
            Find Your Place at<br />
            <span className="gradient-text-gold">American Dream</span>
          </h2>
          <div className="divider-gold" style={{ marginBottom: '1.5rem' }} />
          <p style={{ maxWidth: '600px', color: 'rgba(245,245,240,0.55)', lineHeight: 1.8, fontSize: '0.95rem' }}>
            Whether you're a global luxury flagship or a first-time pop-up, there's a leasing path designed for your brand. 97% occupancy means limited availability — act now.
          </p>
        </motion.div>

        {/* Leasing Path Cards */}
        <div
          className="two-col-grid leasing-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1px',
            background: 'rgba(201,168,76,0.08)',
            marginBottom: '4rem',
          }}
        >
          {LEASING_PATHS.map((path, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i }}
              className="card-hover"
              style={{
                padding: '3rem',
                background: '#0A0A0A',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: path.color,
                opacity: 0.6,
              }} />

              <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{path.icon}</div>

              <div style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: path.color,
                marginBottom: '0.5rem',
              }}>
                {path.sqft}
              </div>

              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '1.6rem',
                fontWeight: 700,
                color: '#F5F5F0',
                marginBottom: '1rem',
                lineHeight: 1.2,
              }}>
                {path.category}
              </h3>

              <p style={{
                fontSize: '0.875rem',
                color: 'rgba(245,245,240,0.55)',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}>
                {path.description}
              </p>

              <button
                onClick={() => scrollTo('contact')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'none',
                  border: `1px solid ${path.color}50`,
                  color: path.color,
                  padding: '0.75rem 1.5rem',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = `${path.color}15`;
                  e.currentTarget.style.borderColor = path.color;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'none';
                  e.currentTarget.style.borderColor = `${path.color}50`;
                }}
              >
                {path.cta}
                <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Availability Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '2rem',
            alignItems: 'center',
            padding: '3rem',
            background: 'linear-gradient(135deg, rgba(201,168,76,0.06) 0%, rgba(201,168,76,0.02) 100%)',
            border: '1px solid rgba(201,168,76,0.15)',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#C9A84C',
              marginBottom: '0.5rem',
            }}>
              Limited Availability
            </div>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#F5F5F0',
              marginBottom: '0.5rem',
            }}>
              97% Occupancy. Act Now.
            </h3>
            <p style={{ color: 'rgba(245,245,240,0.5)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              A small number of premium positions are currently available. Our leasing team is ready to discuss your requirements.
            </p>
          </div>
          <button onClick={() => scrollTo('contact')} className="cta-primary" style={{ whiteSpace: 'nowrap' }}>
            Request Availability
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

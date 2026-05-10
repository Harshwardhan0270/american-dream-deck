import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { ATTRACTIONS } from '../data/content';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function AttractionsSection({ scrollTo }) {
  const { ref, inView } = useInView(0.1);
  const [activeAttraction, setActiveAttraction] = useState(0);

  const active = ATTRACTIONS[activeAttraction];

  return (
    <section
      id="attractions"
      style={{ background: '#0D0D0D', padding: '8rem 0', overflow: 'hidden' }}
    >
      <div className="container-max" style={{ padding: '0 2rem' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '4rem' }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>
            Attractions & Entertainment
          </span>
          <h2 className="section-title" style={{ marginBottom: '1rem', maxWidth: '700px' }}>
            The Largest Indoor Entertainment Complex in the Western Hemisphere
          </h2>
          <div className="divider-gold" style={{ marginBottom: '1.5rem' }} />
          <p style={{ maxWidth: '600px', color: 'rgba(245,245,240,0.55)', lineHeight: 1.8, fontSize: '0.95rem' }}>
            Six world-class attractions under one roof. This is what separates American Dream from every other retail property on the planet — and why 40 million people visit every year.
          </p>
        </motion.div>

        {/* Interactive Attraction Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2px', background: 'rgba(201,168,76,0.08)', marginBottom: '4rem' }}>
          {/* Left: Attraction List */}
          <div style={{ background: '#0D0D0D' }}>
            {ATTRACTIONS.map((attraction, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 * i }}
                onClick={() => setActiveAttraction(i)}
                style={{
                  width: '100%',
                  background: activeAttraction === i ? 'rgba(201,168,76,0.06)' : 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  borderLeft: activeAttraction === i ? `3px solid ${attraction.color}` : '3px solid transparent',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{attraction.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: activeAttraction === i ? '#F5F5F0' : 'rgba(245,245,240,0.5)',
                    marginBottom: '0.2rem',
                    transition: 'color 0.3s ease',
                  }}>
                    {attraction.name}
                  </div>
                  <div style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: activeAttraction === i ? attraction.color : 'rgba(245,245,240,0.25)',
                    transition: 'color 0.3s ease',
                  }}>
                    {attraction.category}
                  </div>
                </div>
                <ChevronRight
                  size={14}
                  style={{
                    color: activeAttraction === i ? attraction.color : 'rgba(245,245,240,0.15)',
                    transition: 'color 0.3s ease',
                    flexShrink: 0,
                  }}
                />
              </motion.button>
            ))}
          </div>

          {/* Right: Active Attraction Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAttraction}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              style={{
                background: `linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(20,20,20,0.9) 100%)`,
                padding: '3rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                minHeight: '400px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Background glow */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-20%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${active.color}15 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>{active.icon}</div>

                <div style={{
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: active.color,
                  marginBottom: '0.75rem',
                }}>
                  {active.category}
                </div>

                <h3 style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 700,
                  color: '#F5F5F0',
                  marginBottom: '1.5rem',
                  lineHeight: 1.2,
                }}>
                  {active.name}
                </h3>

                <p style={{
                  color: 'rgba(245,245,240,0.65)',
                  lineHeight: 1.8,
                  fontSize: '1rem',
                  marginBottom: '2rem',
                  maxWidth: '500px',
                }}>
                  {active.description}
                </p>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1.5rem',
                  background: `${active.color}15`,
                  border: `1px solid ${active.color}40`,
                  marginBottom: '2rem',
                }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: active.color, letterSpacing: '0.1em' }}>
                    {active.stats}
                  </span>
                </div>

                <button
                  onClick={() => scrollTo('contact')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'none',
                    border: `1px solid ${active.color}60`,
                    color: active.color,
                    padding: '0.75rem 1.5rem',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  Activation Opportunities
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px',
            background: 'rgba(201,168,76,0.1)',
          }}
        >
          {[
            { value: '6', label: 'World-Class Attractions' },
            { value: '1.5M+', label: 'Sq Ft of Entertainment' },
            { value: '40M+', label: 'Annual Visitors' },
            { value: '#1', label: 'Indoor Entertainment in Americas' },
          ].map((stat, i) => (
            <div key={i} style={{ padding: '2rem', background: '#0D0D0D', textAlign: 'center' }}>
              <div style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '2rem',
                fontWeight: 700,
                color: '#C9A84C',
                marginBottom: '0.4rem',
              }}>{stat.value}</div>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.35)' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

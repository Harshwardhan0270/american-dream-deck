import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { EVENTS_HIGHLIGHTS, VENUE_SPECS } from '../data/content';
import { Music, Zap, Calendar, Building2, ArrowRight, Check } from 'lucide-react';

const HIGHLIGHT_ICONS = [Music, Zap, Calendar, Building2];

export default function EventsSection({ scrollTo }) {
  const { ref, inView } = useInView(0.1);
  const { ref: venueRef, inView: venueInView } = useInView(0.1);

  return (
    <section id="events" style={{ background: '#080808', padding: '8rem 0', overflow: 'hidden' }}>
      <div className="container-max" style={{ padding: '0 2rem' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Events & Platform</span>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            A Global Stage.<br />
            <span className="gradient-text-gold">365 Days a Year.</span>
          </h2>
          <div className="divider-gold" style={{ margin: '1.5rem auto' }} />
          <p style={{ maxWidth: '650px', margin: '0 auto', color: 'rgba(245,245,240,0.55)', lineHeight: 1.8, fontSize: '1rem' }}>
            American Dream isn't just a destination — it's a platform. Concerts, brand activations, fashion events, corporate summits, and cultural programming that keeps 40 million people coming back year after year.
          </p>
        </motion.div>

        {/* Event Highlights Grid */}
        <div
          className="two-col-grid events-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1px',
            background: 'rgba(201,168,76,0.08)',
            marginBottom: '5rem',
          }}
        >
          {EVENTS_HIGHLIGHTS.map((highlight, i) => {
            const Icon = HIGHLIGHT_ICONS[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 * i }}
                style={{
                  padding: '3rem',
                  background: '#080808',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: i % 2 === 0
                    ? 'linear-gradient(90deg, #C9A84C, transparent)'
                    : 'linear-gradient(90deg, transparent, #C9A84C)',
                }} />

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                  <div style={{
                    width: '52px',
                    height: '52px',
                    background: 'rgba(201,168,76,0.08)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={22} style={{ color: '#C9A84C' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#C9A84C',
                      marginBottom: '0.5rem',
                    }}>
                      {highlight.stat}
                    </div>
                    <h3 style={{
                      fontFamily: '"Playfair Display", serif',
                      fontSize: '1.4rem',
                      fontWeight: 700,
                      color: '#F5F5F0',
                      marginBottom: '0.75rem',
                      lineHeight: 1.3,
                    }}>
                      {highlight.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'rgba(245,245,240,0.5)', lineHeight: 1.7 }}>
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Venue Specs */}
        <motion.div
          ref={venueRef}
          initial={{ opacity: 0, y: 30 }}
          animate={venueInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '5rem' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label" style={{ display: 'block', marginBottom: '0.75rem' }}>Venue Specifications</span>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '2rem',
              fontWeight: 700,
              color: '#F5F5F0',
            }}>
              World-Class Venues. Unmatched Infrastructure.
            </h3>
          </div>

          <div className="two-col-grid venue-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(201,168,76,0.08)' }}>
            {/* Performing Arts Center */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={venueInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              style={{ padding: '3rem', background: '#080808' }}
            >
              <div style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                marginBottom: '1rem',
              }}>
                Performing Arts Center
              </div>
              <h4 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#F5F5F0',
                marginBottom: '1.5rem',
                lineHeight: 1.3,
              }}>
                {VENUE_SPECS.performingArts.name}
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(201,168,76,0.1)', marginBottom: '2rem' }}>
                {[
                  { value: VENUE_SPECS.performingArts.capacity, label: 'Capacity' },
                  { value: `${VENUE_SPECS.performingArts.sqft} sq ft`, label: 'Total Space' },
                ].map((m, i) => (
                  <div key={i} style={{ padding: '1.25rem', background: '#080808', textAlign: 'center' }}>
                    <div style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.8rem', fontWeight: 700, color: '#C9A84C', marginBottom: '0.3rem' }}>{m.value}</div>
                    <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.35)' }}>{m.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {VENUE_SPECS.performingArts.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Check size={14} style={{ color: '#C9A84C', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.85rem', color: 'rgba(245,245,240,0.6)' }}>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Exposition Center */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={venueInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              style={{ padding: '3rem', background: '#080808' }}
            >
              <div style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                marginBottom: '1rem',
              }}>
                Exposition Center
              </div>
              <h4 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#F5F5F0',
                marginBottom: '1.5rem',
                lineHeight: 1.3,
              }}>
                {VENUE_SPECS.exposition.name}
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(201,168,76,0.1)', marginBottom: '2rem' }}>
                {[
                  { value: VENUE_SPECS.exposition.capacity, label: 'Capacity' },
                  { value: `${VENUE_SPECS.exposition.sqft} sq ft`, label: 'Total Space' },
                ].map((m, i) => (
                  <div key={i} style={{ padding: '1.25rem', background: '#080808', textAlign: 'center' }}>
                    <div style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.8rem', fontWeight: 700, color: '#C9A84C', marginBottom: '0.3rem' }}>{m.value}</div>
                    <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.35)' }}>{m.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {VENUE_SPECS.exposition.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Check size={14} style={{ color: '#C9A84C', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.85rem', color: 'rgba(245,245,240,0.6)' }}>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Book CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={venueInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            padding: '4rem',
            background: 'linear-gradient(135deg, rgba(201,168,76,0.06) 0%, rgba(201,168,76,0.02) 100%)',
            border: '1px solid rgba(201,168,76,0.15)',
            textAlign: 'center',
          }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Ready to Book?</span>
          <h3 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '2rem',
            fontWeight: 700,
            color: '#F5F5F0',
            marginBottom: '1rem',
          }}>
            Bring Your Event to the World's Most Extraordinary Stage
          </h3>
          <p style={{ color: 'rgba(245,245,240,0.5)', marginBottom: '2.5rem', maxWidth: '500px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            From intimate brand activations to 20,000-person conventions. Our events team is ready to make it happen.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => scrollTo('contact')} className="cta-primary">
              Book a Venue
              <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollTo('contact')} className="cta-secondary">
              Download Event Kit
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

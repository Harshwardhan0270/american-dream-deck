import { motion } from 'framer-motion';
import { MapPin, Users, TrendingUp, Clock } from 'lucide-react';
import { useInView } from '../hooks/useScrollSection';
import { WHY_STATS, DEMOGRAPHICS } from '../data/content';

function StatCard({ stat, index }) {
  const { ref, inView } = useInView(0.2);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        padding: '2rem',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201, 168, 76, 0.1)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Corner accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '40px',
        height: '2px',
        background: '#C9A84C',
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '2px',
        height: '40px',
        background: '#C9A84C',
      }} />

      <div className="stat-number" style={{ marginBottom: '0.5rem' }}>{stat.value}</div>
      <div style={{
        fontSize: '0.85rem',
        fontWeight: 600,
        color: '#F5F5F0',
        marginBottom: '0.5rem',
        letterSpacing: '0.05em',
      }}>
        {stat.label}
      </div>
      <div style={{
        fontSize: '0.75rem',
        color: 'rgba(245, 245, 240, 0.45)',
        lineHeight: 1.5,
      }}>
        {stat.sub}
      </div>
    </motion.div>
  );
}

function DemographicBar({ label, pct, index }) {
  const { ref, inView } = useInView(0.2);

  return (
    <div ref={ref} style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'rgba(245,245,240,0.7)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: '0.8rem', color: '#C9A84C', fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ height: '3px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #C9A84C, #E8C97A)',
            borderRadius: '2px',
          }}
        />
      </div>
    </div>
  );
}

export default function WhySection() {
  const { ref: titleRef, inView: titleInView } = useInView(0.2);
  const { ref: mapRef, inView: mapInView } = useInView(0.2);

  return (
    <section id="why" style={{ background: '#0A0A0A', padding: '8rem 2rem' }}>
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '5rem', maxWidth: '700px' }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>
            The Opportunity
          </span>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            Why American Dream
          </h2>
          <div className="divider-gold" style={{ marginBottom: '1.5rem' }} />
          <p style={{ fontSize: '1.1rem', color: 'rgba(245,245,240,0.6)', lineHeight: 1.8, fontWeight: 300 }}>
            There is no property like this in the Western Hemisphere. American Dream sits at the intersection of the world's most valuable consumer market, the most ambitious entertainment programming, and the most coveted retail environment — all under one roof.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1px',
          background: 'rgba(201, 168, 76, 0.08)',
          marginBottom: '6rem',
        }}>
          {WHY_STATS.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>

        {/* Location & Demographics */}
        <div
          className="two-col-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Location Visual */}
          <motion.div
            ref={mapRef}
            initial={{ opacity: 0, x: -40 }}
            animate={mapInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Location & Access</span>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '2rem',
              fontWeight: 700,
              color: '#F5F5F0',
              marginBottom: '1.5rem',
              lineHeight: 1.2,
            }}>
              The Center of the World's Largest Market
            </h3>
            <p style={{ color: 'rgba(245,245,240,0.6)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
              Located in East Rutherford, NJ — minutes from Manhattan, with direct access to the Meadowlands Sports Complex, Newark Liberty International Airport, and the most densely populated corridor in North America.
            </p>

            {/* Location Stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: MapPin, label: '10 minutes from Manhattan', sub: 'Via NJ Transit direct service' },
                { icon: Users, label: '120M people within 1 hour', sub: 'Largest consumer catchment on Earth' },
                { icon: TrendingUp, label: '$85K average household income', sub: 'Premium purchasing power' },
                { icon: Clock, label: '4.2 hour average dwell time', sub: '3x longer than traditional malls' },
              ].map(({ icon: Icon, label, sub }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={mapInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    padding: '1rem',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <div style={{
                    width: '36px',
                    height: '36px',
                    background: 'rgba(201, 168, 76, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={16} style={{ color: '#C9A84C' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#F5F5F0', marginBottom: '0.2rem' }}>{label}</div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(245,245,240,0.4)' }}>{sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Demographics */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={mapInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Visitor Demographics</span>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '2rem',
              fontWeight: 700,
              color: '#F5F5F0',
              marginBottom: '1.5rem',
              lineHeight: 1.2,
            }}>
              The Audience You Want to Reach
            </h3>

            {/* Key Metrics */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1px',
              background: 'rgba(201, 168, 76, 0.1)',
              marginBottom: '2.5rem',
            }}>
              {[
                { value: DEMOGRAPHICS.avgDwellTime, label: 'Avg. Dwell Time' },
                { value: DEMOGRAPHICS.repeatVisitRate, label: 'Repeat Visit Rate' },
                { value: DEMOGRAPHICS.internationalVisitors, label: 'International Visitors' },
                { value: `${DEMOGRAPHICS.avgAge}`, label: 'Average Visitor Age' },
              ].map((m, i) => (
                <div key={i} style={{
                  padding: '1.25rem',
                  background: '#0A0A0A',
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: '#C9A84C',
                    marginBottom: '0.3rem',
                  }}>{m.value}</div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.4)' }}>{m.label}</div>
                </div>
              ))}
            </div>

            {/* Visitor Segments */}
            <div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '1.5rem', fontWeight: 600 }}>
                Visitor Segments
              </div>
              {DEMOGRAPHICS.segments.map((seg, i) => (
                <DemographicBar key={i} label={seg.label} pct={seg.pct} index={i} />
              ))}
            </div>

            {/* Quote */}
            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              borderLeft: '2px solid #C9A84C',
              background: 'rgba(201, 168, 76, 0.04)',
            }}>
              <p style={{ fontSize: '0.9rem', color: 'rgba(245,245,240,0.7)', lineHeight: 1.7, fontStyle: 'italic' }}>
                "American Dream has redefined what a shopping destination can be. It's not a mall — it's a platform."
              </p>
              <p style={{ fontSize: '0.7rem', color: '#C9A84C', marginTop: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
                — Retail Industry Analyst, 2024
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #why .two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

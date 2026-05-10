import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { SPONSORSHIP_TIERS } from '../data/content';
import { ArrowRight, Check } from 'lucide-react';

export default function SponsorshipSection({ scrollTo }) {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="sponsorship" style={{ background: '#0D0D0D', padding: '8rem 0' }}>
      <div className="container-max" style={{ padding: '0 2rem' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Brand Partnerships</span>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Reach 40 Million People.<br />
            <span className="gradient-text-gold">Own the Moment.</span>
          </h2>
          <div className="divider-gold" style={{ margin: '1.5rem auto' }} />
          <p style={{ maxWidth: '600px', margin: '0 auto', color: 'rgba(245,245,240,0.55)', lineHeight: 1.8, fontSize: '1rem' }}>
            American Dream is the most powerful brand activation platform in North America. 40 million annual visitors, premium demographics, and a property that commands attention — your brand belongs here.
          </p>
        </motion.div>

        {/* Audience Data Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="audience-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px',
            background: 'rgba(201,168,76,0.1)',
            marginBottom: '5rem',
          }}
        >
          {[
            { value: '40M+', label: 'Annual Visitors', sub: 'Verified foot traffic' },
            { value: '$85K', label: 'Avg. HHI', sub: 'Premium purchasing power' },
            { value: '35%', label: 'International', sub: 'Global brand exposure' },
            { value: '72%', label: 'Repeat Visitors', sub: 'Sustained brand recall' },
          ].map((stat, i) => (
            <div key={i} style={{ padding: '2rem', background: '#0D0D0D', textAlign: 'center' }}>
              <div style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '2rem',
                fontWeight: 700,
                color: '#C9A84C',
                marginBottom: '0.3rem',
              }}>{stat.value}</div>
              <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#F5F5F0', marginBottom: '0.25rem' }}>{stat.label}</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(245,245,240,0.35)', letterSpacing: '0.05em' }}>{stat.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Tier Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'rgba(201,168,76,0.08)',
          marginBottom: '4rem',
        }}>
          {SPONSORSHIP_TIERS.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i }}
              style={{
                padding: '3rem 2.5rem',
                background: '#0D0D0D',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {i === 0 && (
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, #C9A84C, #E8C97A)',
                }} />
              )}

              <div style={{
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: tier.color,
                marginBottom: '0.75rem',
              }}>
                {tier.tier}
              </div>

              <div style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '1.8rem',
                fontWeight: 700,
                color: '#F5F5F0',
                marginBottom: '2rem',
                lineHeight: 1,
              }}>
                {tier.investment}
                <span style={{ fontSize: '0.8rem', color: 'rgba(245,245,240,0.4)', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}> /year</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginBottom: '2.5rem' }}>
                {tier.benefits.map((benefit, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <Check size={14} style={{ color: tier.color, flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '0.82rem', color: 'rgba(245,245,240,0.6)', lineHeight: 1.5 }}>{benefit}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollTo('contact')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: i === 0 ? 'linear-gradient(135deg, #C9A84C, #E8C97A)' : 'none',
                  border: i === 0 ? 'none' : `1px solid ${tier.color}40`,
                  color: i === 0 ? '#0A0A0A' : tier.color,
                  padding: '0.875rem 1.75rem',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  width: '100%',
                  justifyContent: 'center',
                }}
              >
                Inquire About {tier.tier}
                <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Activation Examples */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-label">Past Brand Partners</span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'rgba(201,168,76,0.06)',
          }}>
            {[
              { brand: 'NIKE', activation: 'Air Max Launch Event', reach: '2.4M impressions', color: '#EF4444' },
              { brand: 'SAMSUNG', activation: 'Galaxy S Series Reveal', reach: '3.1M impressions', color: '#3B82F6' },
              { brand: 'PORSCHE', activation: 'Taycan Test Drive Experience', reach: '1.8M impressions', color: '#10B981' },
              { brand: 'COCA-COLA', activation: 'Summer Activation Campaign', reach: '5.2M impressions', color: '#F59E0B' },
              { brand: 'NETFLIX', activation: 'Series Premiere Pop-Up', reach: '4.7M impressions', color: '#EF4444' },
              { brand: 'ADIDAS', activation: 'Originals Collection Drop', reach: '2.9M impressions', color: '#8B5CF6' },
            ].map((item, i) => (
              <div key={i} style={{
                padding: '2rem',
                background: '#0D0D0D',
                borderLeft: `2px solid ${item.color}30`,
              }}>
                <div style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: '#F5F5F0',
                  marginBottom: '0.4rem',
                  letterSpacing: '0.05em',
                }}>{item.brand}</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(245,245,240,0.5)', marginBottom: '0.5rem' }}>{item.activation}</div>
                <div style={{ fontSize: '0.7rem', color: item.color, fontWeight: 600 }}>{item.reach}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

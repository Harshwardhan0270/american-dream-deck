import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { RETAIL_STATS, RETAIL_TENANTS } from '../data/content';
import { ArrowRight } from 'lucide-react';

const BRAND_LOGOS = [
  'HERMÈS', 'LOUIS VUITTON', 'GUCCI', 'SAKS FIFTH AVENUE',
  'APPLE', 'NIKE', 'ZARA', 'H&M', 'UNIQLO', 'ADIDAS',
  'PRIMARK', 'DIN TAI FUNG', 'EATALY', 'NOBU',
];

function TenantTicker() {
  return (
    <div style={{ overflow: 'hidden', padding: '1.5rem 0', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
      <motion.div
        animate={{ x: [0, -2000] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{ display: 'flex', gap: '4rem', whiteSpace: 'nowrap', width: 'max-content' }}
      >
        {[...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS].map((brand, i) => (
          <span
            key={i}
            style={{
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.25em',
              color: i % 3 === 0 ? '#C9A84C' : 'rgba(245,245,240,0.25)',
              textTransform: 'uppercase',
            }}
          >
            {brand}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function RetailSection({ scrollTo }) {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="retail" style={{ background: '#0D0D0D', padding: '8rem 0' }}>
      {/* Ticker */}
      <TenantTicker />

      <div className="container-max" style={{ padding: '5rem 2rem 0' }}>
        <div className="two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          {/* Left: Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Retail Environment</span>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              The Most Coveted<br />
              <span className="gradient-text-gold">Retail Address</span><br />
              in North America
            </h2>
            <div className="divider-gold" style={{ marginBottom: '1.5rem' }} />
            <p style={{ color: 'rgba(245,245,240,0.6)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
              450+ brands across every tier — from global luxury flagships to fast fashion, from tech giants to independent boutiques. American Dream offers co-tenancy with the world's most recognized names and a customer base that comes to spend.
            </p>
            <p style={{ color: 'rgba(245,245,240,0.6)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              With a 97% occupancy rate and sales per square foot that outperform every comparable property in the region, the numbers speak for themselves.
            </p>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(201,168,76,0.1)', marginBottom: '2.5rem' }}>
              {RETAIL_STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  style={{ padding: '1.25rem', background: '#0D0D0D' }}
                >
                  <div style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: '#C9A84C',
                    marginBottom: '0.3rem',
                  }}>{stat.value}</div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.4)' }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <button onClick={() => scrollTo('leasing')} className="cta-primary">
              Explore Leasing Opportunities
              <ArrowRight size={16} />
            </button>
          </motion.div>

          {/* Right: Visual Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(201,168,76,0.08)' }}
          >
            {[
              { bg: 'linear-gradient(135deg, #1a0a00, #2d1500)', label: 'Luxury Wing', sub: '50+ Premium Brands', icon: '💎' },
              { bg: 'linear-gradient(135deg, #0a0a1a, #15152d)', label: 'Fashion District', sub: '120+ Fashion Retailers', icon: '👗' },
              { bg: 'linear-gradient(135deg, #0a1a0a, #152d15)', label: 'Tech & Lifestyle', sub: 'Apple, Samsung & More', icon: '📱' },
              { bg: 'linear-gradient(135deg, #1a1a0a, #2d2d15)', label: 'Pop-Up Spaces', sub: 'Flexible Short-Term', icon: '⚡' },
              { bg: 'linear-gradient(135deg, #1a0a1a, #2d152d)', label: 'Sports & Active', sub: 'Nike, Adidas & More', icon: '👟' },
              { bg: 'linear-gradient(135deg, #0a1a1a, #152d2d)', label: 'Beauty & Wellness', sub: 'Sephora, Ulta & More', icon: '✨' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 * i }}
                className="card-hover"
                style={{
                  background: item.bg,
                  padding: '2rem 1.5rem',
                  cursor: 'pointer',
                  minHeight: '140px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F5F5F0', marginBottom: '0.25rem' }}>{item.label}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(245,245,240,0.4)', letterSpacing: '0.05em' }}>{item.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

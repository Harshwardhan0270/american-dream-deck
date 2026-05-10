import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { LUXURY_FEATURES } from '../data/content';
import { Diamond, Crown, Star, ArrowRight } from 'lucide-react';

const ICON_MAP = { diamond: Diamond, crown: Crown, star: Star };

const LUXURY_BRANDS = ['HERMES', 'LOUIS VUITTON', 'GUCCI', 'PRADA', 'CHANEL', 'DIOR', 'BOTTEGA VENETA', 'SAINT LAURENT'];

export default function LuxurySection({ scrollTo }) {
  const { ref, inView } = useInView(0.15);

  return (
    <section
      id="luxury"
      style={{
        position: 'relative',
        background: '#080808',
        padding: '8rem 0',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(ellipse at 70% 50%, rgba(201, 168, 76, 0.04) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="container-max" style={{ padding: '0 2rem', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>The Luxury Collection</span>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Where the World's Greatest Brands Belong
          </h2>
          <div className="divider-gold" style={{ margin: '1.5rem auto' }} />
          <p style={{ maxWidth: '600px', margin: '0 auto', color: 'rgba(245,245,240,0.55)', lineHeight: 1.8, fontSize: '1rem' }}>
            A dedicated luxury wing that rivals the finest shopping streets in the world. Marble floors, bespoke architecture, and a clientele that expects the extraordinary.
          </p>
        </motion.div>

        {/* Brand Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          style={{ marginBottom: '5rem' }}
        >
          <div style={{
            display: 'flex',
            gap: '3rem',
            padding: '2rem 0',
            borderTop: '1px solid rgba(201,168,76,0.12)',
            borderBottom: '1px solid rgba(201,168,76,0.12)',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}>
            {LUXURY_BRANDS.map((brand, i) => (
              <span key={i} style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.3em',
                color: i % 2 === 0 ? 'rgba(245,245,240,0.5)' : 'rgba(201,168,76,0.6)',
                textTransform: 'uppercase',
              }}>
                {brand}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div
          className="three-col-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'rgba(201,168,76,0.08)',
            marginBottom: '5rem',
          }}
        >
          {LUXURY_FEATURES.map((feature, i) => {
            const Icon = ICON_MAP[feature.icon] || Star;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                style={{ padding: '3rem 2.5rem', background: '#080808', position: 'relative' }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: 'rgba(201,168,76,0.08)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                }}>
                  <Icon size={20} style={{ color: '#C9A84C' }} />
                </div>
                <h3 style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: '#F5F5F0',
                  marginBottom: '1rem',
                  lineHeight: 1.3,
                }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(245,245,240,0.5)', lineHeight: 1.7 }}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Full-width luxury visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            position: 'relative',
            height: '400px',
            background: 'linear-gradient(135deg, #1a0f00 0%, #0d0800 30%, #1a1000 60%, #0a0800 100%)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Decorative elements */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(201, 168, 76, 0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201, 168, 76, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }} />
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
          }} />

          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '2rem' }}>
            <div style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              fontWeight: 700,
              color: '#F5F5F0',
              marginBottom: '1rem',
              letterSpacing: '0.05em',
            }}>
              $1,200 Sales Per Sq Ft
            </div>
            <div style={{ fontSize: '0.8rem', color: 'rgba(201,168,76,0.8)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '2rem' }}>
              Luxury Wing Performance
            </div>
            <p style={{ maxWidth: '500px', color: 'rgba(245,245,240,0.5)', lineHeight: 1.7, fontSize: '0.9rem', margin: '0 auto 2rem' }}>
              Our luxury tenants consistently outperform their locations in comparable properties. The American Dream customer comes to spend — and they do.
            </p>
            <button onClick={() => scrollTo('leasing')} className="cta-primary">
              Inquire About Luxury Leasing
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

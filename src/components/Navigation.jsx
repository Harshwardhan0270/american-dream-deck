import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { NAV_SECTIONS } from '../data/content';

export default function Navigation({ activeSection, scrollTo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: scrolled
            ? 'rgba(10, 10, 10, 0.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201, 168, 76, 0.1)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <div className="container-max" style={{ padding: '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
            {/* Logo */}
            <button
              onClick={() => handleNav('hero')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '2px' }}
            >
              <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.1rem', fontWeight: 700, color: '#F5F5F0', letterSpacing: '0.05em', lineHeight: 1 }}>
                AMERICAN
              </span>
              <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.1rem', fontWeight: 700, color: '#C9A84C', letterSpacing: '0.05em', lineHeight: 1 }}>
                DREAM
              </span>
            </button>

            {/* Desktop Nav Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden-mobile">
              {NAV_SECTIONS.slice(1, -1).map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleNav(section.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: activeSection === section.id ? '#C9A84C' : 'rgba(245, 245, 240, 0.6)',
                    transition: 'color 0.3s ease',
                    padding: '0.25rem 0',
                    position: 'relative',
                  }}
                >
                  {section.label}
                  {activeSection === section.id && (
                    <motion.div
                      layoutId="nav-indicator"
                      style={{
                        position: 'absolute',
                        bottom: '-2px',
                        left: 0,
                        right: 0,
                        height: '1px',
                        background: '#C9A84C',
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* CTA + Hamburger */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                onClick={() => handleNav('contact')}
                className="cta-primary hidden-mobile"
                style={{ padding: '0.6rem 1.5rem', fontSize: '0.65rem' }}
              >
                Get in Touch
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F5F5F0', padding: '0.5rem' }}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Full-Screen Mobile/Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 49,
              background: 'rgba(10, 10, 10, 0.98)',
              backdropFilter: 'blur(30px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '2rem',
            }}
          >
            <div style={{ maxWidth: '400px', margin: '0 auto', width: '100%' }}>
              <div style={{ marginBottom: '3rem' }}>
                <span className="section-label">Navigation</span>
              </div>
              {NAV_SECTIONS.map((section, i) => (
                <motion.button
                  key={section.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(section.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    padding: '1.25rem 0',
                    cursor: 'pointer',
                    color: activeSection === section.id ? '#C9A84C' : '#F5F5F0',
                    fontFamily: '"Playfair Display", serif',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    textAlign: 'left',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {section.label}
                  <ChevronRight size={18} style={{ color: '#C9A84C', opacity: activeSection === section.id ? 1 : 0.3 }} />
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{ marginTop: '2rem' }}
              >
                <button
                  onClick={() => handleNav('contact')}
                  className="cta-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Schedule a Conversation
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Section Dots (Desktop) */}
      <div
        className="hidden-mobile"
        style={{
          position: 'fixed',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 40,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          alignItems: 'center',
        }}
      >
        {NAV_SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => handleNav(section.id)}
            title={section.label}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <div
              style={{
                width: activeSection === section.id ? '24px' : '6px',
                height: '6px',
                borderRadius: activeSection === section.id ? '3px' : '50%',
                background: activeSection === section.id ? '#C9A84C' : 'rgba(245, 245, 240, 0.25)',
                transition: 'all 0.3s ease',
              }}
            />
          </button>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}

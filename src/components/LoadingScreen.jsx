import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 400);
          return 100;
        }
        return p + Math.random() * 18 + 5;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#0A0A0A',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <div style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#F5F5F0',
              letterSpacing: '0.1em',
              lineHeight: 1,
            }}>
              AMERICAN
            </div>
            <div style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '2.5rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #C9A84C 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '0.1em',
              lineHeight: 1,
            }}>
              DREAM
            </div>
          </motion.div>

          {/* Progress bar */}
          <div style={{ width: '200px', height: '1px', background: 'rgba(255,255,255,0.08)', position: 'relative' }}>
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                background: 'linear-gradient(90deg, #C9A84C, #E8C97A)',
                width: `${Math.min(progress, 100)}%`,
                transition: 'width 0.1s ease',
              }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{
              marginTop: '1.5rem',
              fontSize: '0.6rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'rgba(245,245,240,0.25)',
            }}
          >
            East Rutherford, New Jersey
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

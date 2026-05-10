import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollSection';
import { ArrowRight, Mail, Phone, MapPin, Check } from 'lucide-react';

const INQUIRY_TYPES = [
  { id: 'leasing', label: 'Retail Leasing' },
  { id: 'luxury', label: 'Luxury Leasing' },
  { id: 'fnb', label: 'F&B Leasing' },
  { id: 'popup', label: 'Pop-Up / Short-Term' },
  { id: 'sponsorship', label: 'Sponsorship / Brand Partnership' },
  { id: 'events', label: 'Event Booking' },
  { id: 'venue', label: 'Venue Rental' },
  { id: 'other', label: 'Other' },
];

export default function ContactSection() {
  const { ref, inView } = useInView(0.1);
  const [selected, setSelected] = useState('leasing');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ background: '#080808', padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background radial */}
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '800px',
        height: '400px',
        background: 'radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)',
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
          <span className="section-label" style={{ display: 'block', marginBottom: '1rem' }}>Let's Talk</span>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Start the Conversation
          </h2>
          <div className="divider-gold" style={{ margin: '1.5rem auto' }} />
          <p style={{ maxWidth: '500px', margin: '0 auto', color: 'rgba(245,245,240,0.5)', lineHeight: 1.8 }}>
            Our commercial team is ready to discuss leasing, sponsorship, and event opportunities. Tell us what you're looking for.
          </p>
        </motion.div>

        <div className="two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' }}>
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#F5F5F0',
                marginBottom: '1.5rem',
              }}>
                Commercial Leasing & Partnerships
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  { icon: Mail, label: 'leasing@americandream.com', sub: 'Retail & F&B Leasing' },
                  { icon: Mail, label: 'partnerships@americandream.com', sub: 'Sponsorship & Brand Partnerships' },
                  { icon: Mail, label: 'events@americandream.com', sub: 'Event Bookings & Venue Rental' },
                  { icon: Phone, label: '+1 (201) 559-3300', sub: 'Main Commercial Line' },
                  { icon: MapPin, label: '1 American Dream Way, East Rutherford, NJ 07073', sub: 'Property Address' },
                ].map(({ icon: Icon, label, sub }, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      background: 'rgba(201,168,76,0.08)',
                      border: '1px solid rgba(201,168,76,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={15} style={{ color: '#C9A84C' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', color: '#F5F5F0', fontWeight: 500, marginBottom: '0.15rem' }}>{label}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(245,245,240,0.35)' }}>{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{
              padding: '2rem',
              background: 'rgba(201,168,76,0.04)',
              border: '1px solid rgba(201,168,76,0.1)',
            }}>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '1.25rem' }}>
                Why Act Now
              </div>
              {[
                '97% occupancy — limited positions available',
                '40M+ annual visitors and growing',
                'Q4 2025 openings available in select categories',
                'Flexible lease structures for new concepts',
              ].map((point, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.875rem' }}>
                  <Check size={13} style={{ color: '#C9A84C', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ fontSize: '0.8rem', color: 'rgba(245,245,240,0.6)', lineHeight: 1.5 }}>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  padding: '4rem',
                  background: 'rgba(201,168,76,0.04)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  textAlign: 'center',
                }}
              >
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: 'rgba(201,168,76,0.1)',
                  border: '1px solid rgba(201,168,76,0.3)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                }}>
                  <Check size={28} style={{ color: '#C9A84C' }} />
                </div>
                <h3 style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: '#F5F5F0',
                  marginBottom: '1rem',
                }}>
                  Message Received
                </h3>
                <p style={{ color: 'rgba(245,245,240,0.5)', lineHeight: 1.7, marginBottom: '2rem' }}>
                  Thank you for your interest in American Dream. A member of our commercial team will be in touch within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="cta-secondary"
                  style={{ margin: '0 auto' }}
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{
                padding: '3rem',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}>
                {/* Inquiry Type */}
                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '0.875rem' }}>
                    Inquiry Type
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {INQUIRY_TYPES.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelected(type.id)}
                        style={{
                          padding: '0.5rem 1rem',
                          background: selected === type.id ? 'rgba(201,168,76,0.15)' : 'transparent',
                          border: selected === type.id ? '1px solid rgba(201,168,76,0.5)' : '1px solid rgba(255,255,255,0.08)',
                          color: selected === type.id ? '#C9A84C' : 'rgba(245,245,240,0.4)',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          letterSpacing: '0.05em',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name + Company */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  {[
                    { key: 'name', label: 'Full Name', placeholder: 'Jane Smith', required: true },
                    { key: 'company', label: 'Company / Brand', placeholder: 'Acme Corp', required: true },
                  ].map(({ key, label, placeholder, required }) => (
                    <div key={key}>
                      <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.4)', marginBottom: '0.5rem' }}>
                        {label}
                      </label>
                      <input
                        type="text"
                        placeholder={placeholder}
                        required={required}
                        value={form[key]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        style={{
                          width: '100%',
                          padding: '0.875rem 1rem',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: '#F5F5F0',
                          fontSize: '0.875rem',
                          outline: 'none',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'Inter, sans-serif',
                        }}
                        onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.4)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                      />
                    </div>
                  ))}
                </div>

                {/* Email + Phone */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  {[
                    { key: 'email', label: 'Email Address', placeholder: 'jane@company.com', type: 'email', required: true },
                    { key: 'phone', label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel', required: false },
                  ].map(({ key, label, placeholder, type, required }) => (
                    <div key={key}>
                      <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.4)', marginBottom: '0.5rem' }}>
                        {label}
                      </label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        required={required}
                        value={form[key]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        style={{
                          width: '100%',
                          padding: '0.875rem 1rem',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: '#F5F5F0',
                          fontSize: '0.875rem',
                          outline: 'none',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'Inter, sans-serif',
                        }}
                        onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.4)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                      />
                    </div>
                  ))}
                </div>

                {/* Message */}
                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,245,240,0.4)', marginBottom: '0.5rem' }}>
                    Message
                  </label>
                  <textarea
                    placeholder="Tell us about your brand, your goals, and what you're looking for at American Dream..."
                    rows={4}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1rem',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#F5F5F0',
                      fontSize: '0.875rem',
                      outline: 'none',
                      resize: 'vertical',
                      fontFamily: 'Inter, sans-serif',
                      transition: 'border-color 0.2s ease',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                <button type="submit" className="cta-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Inquiry
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

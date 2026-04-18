"use client";
import React, { useState, useEffect } from 'react';

const C = {
  overlay: 'rgba(0,0,0,0.82)',
  card: '#1a1a2e',
  secondary: '#12121e',
  border: '#2d2d4a',
  borderFocus: '#6366f1',
  textPrimary: '#f1f5f9',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  gold: '#f59e0b',
  orange: '#f97316',
  indigo: '#6366f1',
  indigoLight: '#818cf8',
  green: '#10b981',
  red: '#ef4444',
};

interface BookingFormProps {
  professionalId: number;
  professionalName: string;
  onClose: () => void;
}

interface FormData {
  name: string;
  contact: string;
  description: string;
  date: string;
}

export default function BookingForm({ professionalId, professionalName, onClose }: BookingFormProps) {
  const [form, setForm] = useState<FormData>({ name: '', contact: '', description: '', date: '' });
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.contact.trim()) e.contact = 'Contact number is required';
    else if (!/^\+?[\d\s\-().]{6,}$/.test(form.contact)) e.contact = 'Enter a valid contact number';
    if (!form.description.trim()) e.description = 'Please describe your requirement';
    if (!form.date) e.date = 'Booking date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      const booking = {
        id: Date.now(),
        professionalId,
        professionalName,
        ...form,
        createdAt: new Date().toISOString(),
      };
      const existing = JSON.parse(localStorage.getItem('bookings') || '[]');
      existing.unshift(booking);
      localStorage.setItem('bookings', JSON.stringify(existing));
      setSubmitting(false);
      setConfirmed(true);
    }, 700);
  };

  const inputStyle = (field: keyof FormData): React.CSSProperties => ({
    width: '100%',
    display: 'block',
    padding: '11px 14px',
    background: C.secondary,
    border: `1px solid ${errors[field] ? C.red : focusedField === field ? C.borderFocus : C.border}`,
    borderRadius: 10,
    color: C.textPrimary,
    fontSize: 14,
    outline: 'none',
    fontFamily: 'inherit',
    boxShadow: focusedField === field ? `0 0 0 2px ${errors[field] ? 'rgba(239,68,68,0.15)' : 'rgba(99,102,241,0.15)'}` : 'none',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  });

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0,
        background: C.overlay,
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 9999, padding: 24,
      }}
    >
      <div style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 20,
        width: '100%', maxWidth: 480,
        maxHeight: '90vh', overflowY: 'auto',
        boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
        animation: 'slideUp 0.22s ease-out',
      }}>

        {confirmed ? (
          /* ── Confirmation ── */
          <div style={{ padding: '52px 36px', textAlign: 'center' }}>
            <div style={{
              width: 72, height: 72, margin: '0 auto 24px',
              background: 'rgba(16,185,129,0.12)',
              border: `2px solid ${C.green}`,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 30, color: C.green,
            }}>✓</div>

            <h2 style={{ fontSize: 22, fontWeight: 800, color: C.textPrimary, margin: '0 0 12px' }}>
              Booking Confirmed!
            </h2>
            <p style={{ color: C.textSecondary, fontSize: 14, lineHeight: 1.65, margin: '0 0 6px' }}>
              Your booking with <strong style={{ color: C.textPrimary }}>{professionalName}</strong> has been submitted.
            </p>
            <p style={{ color: C.textMuted, fontSize: 13, margin: '0 0 32px' }}>
              Track your booking under <strong style={{ color: C.textSecondary }}>My Bookings</strong>.
            </p>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                onClick={onClose}
                style={{
                  padding: '12px 28px', borderRadius: 10,
                  background: `linear-gradient(135deg, ${C.green}, #059669)`,
                  color: '#fff', fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer',
                }}
              >
                Done
              </button>
              <a
                href="/dashboard"
                style={{
                  padding: '12px 28px', borderRadius: 10,
                  background: 'transparent', border: `1px solid ${C.border}`,
                  color: C.textSecondary, fontWeight: 600, fontSize: 14,
                  display: 'inline-block',
                }}
              >
                View Bookings
              </a>
            </div>
          </div>
        ) : (
          /* ── Form ── */
          <>
            {/* Header */}
            <div style={{
              padding: '24px 28px 20px',
              borderBottom: `1px solid ${C.border}`,
              display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12,
            }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 800, color: C.textPrimary, margin: '0 0 4px' }}>
                  Book Professional
                </h2>
                <p style={{ color: C.textMuted, fontSize: 13, margin: 0 }}>
                  Booking with <span style={{ color: C.gold, fontWeight: 600 }}>{professionalName}</span>
                </p>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: 'transparent', border: `1px solid ${C.border}`,
                  borderRadius: 8, color: C.textMuted, cursor: 'pointer',
                  width: 32, height: 32, fontSize: 20, lineHeight: 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '24px 28px 28px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

                {/* Name */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 7 }}>
                    Your Name <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    style={inputStyle('name')}
                    autoComplete="name"
                  />
                  {errors.name && <p style={{ color: C.red, fontSize: 12, margin: '5px 0 0', display: 'flex', alignItems: 'center', gap: 4 }}>⚠ {errors.name}</p>}
                </div>

                {/* Contact */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 7 }}>
                    Contact Number <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    name="contact"
                    placeholder="+1 555 000 0000"
                    value={form.contact}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('contact')}
                    onBlur={() => setFocusedField(null)}
                    style={inputStyle('contact')}
                    autoComplete="tel"
                  />
                  {errors.contact && <p style={{ color: C.red, fontSize: 12, margin: '5px 0 0' }}>⚠ {errors.contact}</p>}
                </div>

                {/* Description */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 7 }}>
                    Description / Requirement <span style={{ color: C.red }}>*</span>
                  </label>
                  <textarea
                    name="description"
                    placeholder="Describe your project, shoot location, timeline, etc."
                    value={form.description}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('description')}
                    onBlur={() => setFocusedField(null)}
                    rows={4}
                    style={{ ...inputStyle('description'), resize: 'vertical' }}
                  />
                  {errors.description && <p style={{ color: C.red, fontSize: 12, margin: '5px 0 0' }}>⚠ {errors.description}</p>}
                </div>

                {/* Date */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 7 }}>
                    Booking Date <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('date')}
                    onBlur={() => setFocusedField(null)}
                    min={new Date().toISOString().split('T')[0]}
                    style={inputStyle('date')}
                  />
                  {errors.date && <p style={{ color: C.red, fontSize: 12, margin: '5px 0 0' }}>⚠ {errors.date}</p>}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 12, paddingTop: 4 }}>
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      flex: 1, padding: '13px',
                      borderRadius: 10,
                      background: submitting
                        ? 'rgba(245,158,11,0.45)'
                        : 'linear-gradient(135deg, #f59e0b, #f97316)',
                      color: submitting ? 'rgba(0,0,0,0.5)' : '#0a0a0f',
                      fontWeight: 700, fontSize: 15,
                      border: 'none', cursor: submitting ? 'not-allowed' : 'pointer',
                      transition: 'opacity 0.2s',
                    }}
                  >
                    {submitting ? 'Submitting...' : 'Confirm Booking'}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    style={{
                      padding: '13px 22px', borderRadius: 10,
                      background: 'transparent', border: `1px solid ${C.border}`,
                      color: C.textMuted, fontWeight: 600, fontSize: 15, cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </>
        )}
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

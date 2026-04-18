"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const C = {
  bg: '#0a0a0f',
  sidebar: '#0e0e1a',
  card: '#1a1a2e',
  secondary: '#12121e',
  border: '#2d2d4a',
  textPrimary: '#f1f5f9',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  gold: '#f59e0b',
  indigo: '#6366f1',
  indigoLight: '#818cf8',
  green: '#10b981',
  red: '#ef4444',
};

interface Booking {
  id: number;
  professionalId: number;
  professionalName: string;
  name: string;
  contact: string;
  description: string;
  date: string;
  createdAt: string;
}

function fmt(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
  });
}

function fmtCreated(iso: string) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function DashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [mounted, setMounted] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('bookings');
    if (stored) setBookings(JSON.parse(stored));
    setMounted(true);
  }, []);

  const handleDelete = (id: number) => {
    setDeletingId(id);
    setTimeout(() => {
      const updated = bookings.filter(b => b.id !== id);
      setBookings(updated);
      localStorage.setItem('bookings', JSON.stringify(updated));
      setDeletingId(null);
    }, 280);
  };

  return (
    <div style={{ minHeight: '100vh', background: C.bg }}>
      {/* Top bar */}
      <div style={{
        background: C.sidebar, borderBottom: `1px solid ${C.border}`,
        padding: '16px 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>🎬</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: C.textPrimary }}>BrowseCrew</span>
        </Link>
        <nav style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Link href="/browse-crew" style={{ color: C.textMuted, fontSize: 14, fontWeight: 500 }}>
            Browse Crew
          </Link>
          <span style={{ color: C.gold, fontWeight: 600, fontSize: 14 }}>My Bookings</span>
        </nav>
      </div>

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px' }}>
        {/* Page header */}
        <div style={{ marginBottom: 36 }}>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.textMuted }}>Home</Link>
            <span style={{ color: '#374151' }}>›</span>
            <span style={{ color: C.gold, fontWeight: 600 }}>My Bookings</span>
          </nav>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.5px', margin: '0 0 8px' }}>
            Your Bookings
          </h1>
          <p style={{ color: C.textMuted, fontSize: 14, margin: 0 }}>
            {!mounted ? 'Loading...' : bookings.length > 0
              ? `${bookings.length} active booking${bookings.length !== 1 ? 's' : ''}`
              : 'No bookings yet'}
          </p>
        </div>

        {!mounted ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[1, 2].map(i => (
              <div key={i} style={{
                height: 140, borderRadius: 16,
                background: C.card, opacity: 0.4, border: `1px solid ${C.border}`,
              }} />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          /* Empty state */
          <div style={{
            background: C.card, border: `1px solid ${C.border}`,
            borderRadius: 20, padding: '80px 40px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 52, marginBottom: 20 }}>📋</div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: C.textSecondary, margin: '0 0 12px' }}>
              No bookings yet
            </h2>
            <p style={{ color: C.textMuted, fontSize: 14, margin: '0 0 32px' }}>
              Browse verified professionals and submit your first booking.
            </p>
            <Link
              href="/browse-crew"
              style={{
                display: 'inline-block', padding: '13px 30px', borderRadius: 12,
                background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                color: '#0a0a0f', fontWeight: 700, fontSize: 15,
              }}
            >
              Browse Crew →
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {bookings.map(booking => (
              <div
                key={booking.id}
                style={{
                  background: C.card,
                  border: `1px solid ${deletingId === booking.id ? 'rgba(239,68,68,0.35)' : C.border}`,
                  borderRadius: 16, padding: '24px 28px',
                  opacity: deletingId === booking.id ? 0 : 1,
                  transition: 'opacity 0.28s, border-color 0.2s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    {/* Booking header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, margin: 0 }}>
                        {booking.professionalName}
                      </h3>
                      <span style={{
                        background: 'rgba(99,102,241,0.15)', color: C.indigoLight,
                        fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99,
                      }}>
                        Booked
                      </span>
                    </div>

                    {/* Detail grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '12px 24px', marginBottom: 14 }}>
                      <DetailField label="Your Name" value={booking.name} />
                      <DetailField label="Contact" value={booking.contact} />
                      <DetailField label="Booking Date" value={fmt(booking.date)} highlight />
                      <DetailField label="Submitted" value={fmtCreated(booking.createdAt)} muted />
                    </div>

                    <div>
                      <p style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 4px' }}>
                        Requirement
                      </p>
                      <p style={{ fontSize: 14, color: C.textSecondary, lineHeight: 1.6, margin: 0 }}>
                        {booking.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                    <Link
                      href={`/professional/${booking.professionalId}`}
                      style={{
                        padding: '9px 18px', borderRadius: 8,
                        background: 'rgba(99,102,241,0.1)', color: C.indigoLight,
                        fontWeight: 600, fontSize: 13, textAlign: 'center', whiteSpace: 'nowrap',
                      }}
                    >
                      View Profile
                    </Link>
                    <button
                      onClick={() => handleDelete(booking.id)}
                      style={{
                        padding: '9px 18px', borderRadius: 8,
                        background: 'rgba(239,68,68,0.08)',
                        border: '1px solid rgba(239,68,68,0.2)',
                        color: '#f87171', fontWeight: 600, fontSize: 13,
                        cursor: 'pointer', whiteSpace: 'nowrap',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ textAlign: 'center', paddingTop: 8 }}>
              <Link href="/browse-crew" style={{ color: C.textMuted, fontSize: 14, fontWeight: 500 }}>
                + Book another professional
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DetailField({ label, value, highlight, muted }: { label: string; value: string; highlight?: boolean; muted?: boolean }) {
  const C_gold = '#f59e0b';
  return (
    <div>
      <p style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 3px' }}>
        {label}
      </p>
      <p style={{ fontSize: 14, color: muted ? '#64748b' : highlight ? C_gold : '#cbd5e1', fontWeight: highlight ? 600 : 400, margin: 0 }}>
        {value}
      </p>
    </div>
  );
}

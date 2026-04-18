"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import BookingForm from './BookingForm';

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
};

interface Professional {
  id: number;
  name: string;
  role: string;
  location: string;
  rating: number;
  verified: boolean;
  bio: string;
  profileImage: string;
}

function StarBar({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(star => (
        <span key={star} style={{ fontSize: 18, color: rating >= star ? C.gold : C.border }}>★</span>
      ))}
      <span style={{ color: C.gold, fontWeight: 700, fontSize: 15, marginLeft: 6 }}>{rating.toFixed(1)}</span>
      <span style={{ color: '#475569', fontSize: 13 }}>/ 5.0</span>
    </div>
  );
}

export default function ProfessionalProfilePage({ id }: { id: string }) {
  const [professional, setProfessional] = useState<Professional | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/professionals.json')
      .then(r => r.json())
      .then((data: Professional[]) => {
        setProfessional(data.find(p => p.id === Number(id)) ?? null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div style={{
      minHeight: '100vh', background: C.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: C.textMuted, fontSize: 16,
    }}>
      Loading profile...
    </div>
  );

  if (!professional) return (
    <div style={{
      minHeight: '100vh', background: C.bg,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', color: C.textMuted,
    }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
      <h2 style={{ color: C.textSecondary, marginBottom: 12 }}>Professional not found</h2>
      <Link href="/browse-crew" style={{ color: C.indigoLight }}>← Back to Browse Crew</Link>
    </div>
  );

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
        <nav style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <Link href="/" style={{ color: C.textMuted }}>Home</Link>
          <span style={{ color: '#374151' }}>›</span>
          <Link href="/browse-crew" style={{ color: C.textMuted }}>Browse Crew</Link>
          <span style={{ color: '#374151' }}>›</span>
          <span style={{ color: C.gold, fontWeight: 600 }}>{professional.name}</span>
        </nav>
      </div>

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px' }}>
        {/* Profile card */}
        <div style={{
          background: C.card, border: `1px solid ${C.border}`,
          borderRadius: 20, overflow: 'hidden', marginBottom: 24,
        }}>
          {/* Cover strip */}
          <div style={{
            height: 110,
            background: 'linear-gradient(135deg, #1e1b4b 0%, #0e0e2a 60%, #12121e 100%)',
          }} />

          <div style={{ padding: '0 36px 36px', marginTop: -52 }}>
            {/* Avatar */}
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: 16 }}>
              <img
                src={professional.profileImage}
                alt={professional.name}
                style={{
                  width: 100, height: 100, borderRadius: '50%',
                  objectFit: 'cover', border: `4px solid ${C.card}`,
                  background: C.secondary, display: 'block',
                }}
                onError={e => {
                  (e.currentTarget as HTMLImageElement).src =
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(professional.name)}&background=1a1a2e&color=f59e0b&size=100`;
                }}
              />
              {professional.verified && (
                <div style={{
                  position: 'absolute', bottom: 4, right: 4,
                  background: C.green, borderRadius: '50%',
                  width: 24, height: 24,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `3px solid ${C.card}`, fontSize: 12, color: '#fff', fontWeight: 700,
                }}>✓</div>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
              <div>
                <h1 style={{ fontSize: 26, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.5px', margin: '0 0 8px' }}>
                  {professional.name}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                  <span style={{
                    display: 'inline-block',
                    background: 'rgba(99, 102, 241, 0.18)',
                    color: C.indigoLight,
                    fontSize: 12, fontWeight: 600,
                    padding: '4px 14px', borderRadius: 99,
                  }}>
                    {professional.role}
                  </span>
                  <span style={{ color: C.textMuted, fontSize: 13, display: 'flex', alignItems: 'center', gap: 3 }}>
                    📍 {professional.location}
                  </span>
                  {professional.verified && (
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      background: 'rgba(16,185,129,0.12)', color: C.green,
                      fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99,
                    }}>
                      ✓ Verified
                    </span>
                  )}
                </div>
                <StarBar rating={professional.rating} />
              </div>

              <button
                onClick={() => setShowBooking(true)}
                style={{
                  padding: '13px 30px', borderRadius: 12,
                  background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                  color: '#0a0a0f', fontWeight: 700, fontSize: 15,
                  border: 'none', cursor: 'pointer',
                  boxShadow: '0 0 24px rgba(245,158,11,0.2)',
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* Bio card */}
        <div style={{
          background: C.card, border: `1px solid ${C.border}`,
          borderRadius: 16, padding: '28px 36px', marginBottom: 28,
        }}>
          <h2 style={{
            fontSize: 11, fontWeight: 700, color: C.textMuted,
            textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 14px',
          }}>
            About
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: 15, lineHeight: 1.75, margin: 0 }}>
            {professional.bio}
          </p>
        </div>

        <Link
          href="/browse-crew"
          style={{ color: C.textMuted, fontSize: 14, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          ← Back to Browse Crew
        </Link>
      </div>

      {showBooking && (
        <BookingForm
          professionalId={professional.id}
          professionalName={professional.name}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}

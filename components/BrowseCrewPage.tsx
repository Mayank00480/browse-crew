"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import FilterPanel from './FilterPanel';

const C = {
  bg: '#0a0a0f',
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

export default function BrowseCrewPage() {
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [filtered, setFiltered] = useState<Professional[]>([]);
  const [filters, setFilters] = useState({ ratingMin: 0, ratingMax: 5, role: '', location: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/professionals.json')
      .then(r => r.json())
      .then(data => { setProfessionals(data); setLoading(false); });
  }, []);

  useEffect(() => {
    let list = professionals.filter(p => p.verified);
    if (filters.ratingMin > 0) list = list.filter(p => p.rating >= filters.ratingMin);
    if (filters.ratingMax < 5) list = list.filter(p => p.rating <= filters.ratingMax);
    if (filters.role) list = list.filter(p => p.role === filters.role);
    if (filters.location) list = list.filter(p => p.location === filters.location);
    setFiltered(list);
  }, [professionals, filters]);

  const resetFilters = () => setFilters({ ratingMin: 0, ratingMax: 5, role: '', location: '' });

  return (
    <div style={{ minHeight: '100vh', background: C.bg, display: 'flex' }}>
      <FilterPanel
        filters={filters}
        setFilters={setFilters}
        resetFilters={resetFilters}
        professionals={professionals}
      />

      <div style={{ flex: 1, padding: '32px 36px', background: C.bg }}>
        {/* Breadcrumb + Header */}
        <div style={{ marginBottom: 28 }}>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16, fontSize: 13 }}>
            <Link href="/" style={{ color: C.textMuted, textDecoration: 'none' }}>Home</Link>
            <span style={{ color: '#374151' }}>›</span>
            <span style={{ color: C.gold, fontWeight: 600 }}>Browse Crew</span>
          </nav>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.5px', margin: '0 0 6px' }}>
            All Verified Professionals
          </h1>
          <p style={{ color: C.textMuted, fontSize: 14, margin: 0 }}>
            {loading ? 'Loading...' : `${filtered.length} professional${filtered.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        {/* Cards grid */}
        {loading ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{
                width: 260, height: 320, borderRadius: 16,
                background: C.card, opacity: 0.4, border: `1px solid ${C.border}`,
              }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
            <h3 style={{ fontSize: 18, fontWeight: 600, color: C.textSecondary, marginBottom: 8 }}>
              No professionals found
            </h3>
            <p style={{ fontSize: 14, color: C.textMuted }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {filtered.map(pro => (
              <ProfCard key={pro.id} pro={pro} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProfCard({ pro }: { pro: any }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: C.card,
        border: `1px solid ${hovered ? '#4b5563' : C.border}`,
        borderRadius: 16,
        padding: '24px 20px',
        width: 260,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.2s',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.5)' : '0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      {/* Avatar */}
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <img
          src={pro.profileImage}
          alt={pro.name}
          style={{
            width: 88, height: 88, borderRadius: '50%',
            objectFit: 'cover', border: `2px solid ${C.border}`,
            background: C.secondary, display: 'block',
          }}
          onError={e => {
            (e.currentTarget as HTMLImageElement).src =
              `https://ui-avatars.com/api/?name=${encodeURIComponent(pro.name)}&background=1a1a2e&color=f59e0b&size=88`;
          }}
        />
        {pro.verified && (
          <div style={{
            position: 'absolute', bottom: 2, right: 2,
            background: C.green, borderRadius: '50%',
            width: 20, height: 20,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${C.card}`, fontSize: 10, color: '#fff', fontWeight: 700,
          }}>✓</div>
        )}
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, margin: '0 0 6px' }}>
        {pro.name}
      </h3>

      <span style={{
        display: 'inline-block',
        background: 'rgba(99, 102, 241, 0.15)',
        color: '#818cf8',
        fontSize: 11, fontWeight: 600,
        padding: '3px 10px', borderRadius: 99, marginBottom: 8,
      }}>
        {pro.role}
      </span>

      <div style={{ color: C.textMuted, fontSize: 12, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 3 }}>
        <span>📍</span> {pro.location}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ color: C.gold, fontSize: 13 }}>★</span>
        <span style={{ color: C.gold, fontWeight: 700, fontSize: 13 }}>{pro.rating.toFixed(1)}</span>
        <span style={{ color: '#475569', fontSize: 11 }}>/5</span>
      </div>

      <Link
        href={`/professional/${pro.id}`}
        style={{
          marginTop: 16, padding: '9px 0', width: '100%',
          borderRadius: 10,
          background: 'linear-gradient(135deg, #6366f1, #818cf8)',
          color: '#fff', fontWeight: 600, fontSize: 13,
          display: 'block', textAlign: 'center',
        }}
      >
        View Profile
      </Link>
    </div>
  );
}

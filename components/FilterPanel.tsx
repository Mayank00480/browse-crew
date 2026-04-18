"use client";
import React from 'react';
import Link from 'next/link';

const C = {
  bg: '#0a0a0f',
  sidebar: '#0e0e1a',
  card: '#1a1a2e',
  secondary: '#12121e',
  border: '#2d2d4a',
  borderHover: '#4b5563',
  textPrimary: '#f1f5f9',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  gold: '#f59e0b',
  indigo: '#6366f1',
  indigoLight: '#818cf8',
};

interface FilterPanelProps {
  filters: { ratingMin: number; ratingMax: number; role: string; location: string };
  setFilters: (f: any) => void;
  resetFilters: () => void;
  professionals: any[];
}

export default function FilterPanel({ filters, setFilters, resetFilters, professionals }: FilterPanelProps) {
  const roles = Array.from(new Set(professionals.map(p => p.role))).sort();
  const locations = Array.from(new Set(professionals.map(p => p.location))).sort();
  const hasActiveFilters = filters.ratingMin > 0 || filters.ratingMax < 5 || filters.role !== '' || filters.location !== '';

  return (
    <aside style={{
      width: 260,
      minHeight: '100vh',
      background: C.sidebar,
      borderRight: `1px solid ${C.border}`,
      padding: '28px 20px',
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Logo */}
      <Link href="/" style={{
        display: 'flex', alignItems: 'center', gap: 8,
        marginBottom: 32, textDecoration: 'none',
      }}>
        <span style={{ fontSize: 20 }}>🎬</span>
        <span style={{ fontSize: 17, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.3px' }}>
          BrowseCrew
        </span>
      </Link>

      {/* Filters heading */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h3 style={{
          fontSize: 11, fontWeight: 700, color: C.textMuted,
          textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0,
        }}>
          Filters
        </h3>
        {hasActiveFilters && (
          <button onClick={resetFilters} style={{
            fontSize: 12, color: C.gold, background: 'transparent',
            border: 'none', cursor: 'pointer', fontWeight: 600, padding: 0,
          }}>
            Reset all
          </button>
        )}
      </div>

      {/* Rating Section */}
      <div style={{ marginBottom: 24 }}>
        <p style={{
          fontSize: 11, fontWeight: 700, color: C.textMuted,
          textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14, margin: '0 0 14px',
        }}>
          Rating Range
        </p>

        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: C.textMuted }}>Min Rating</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.gold }}>★ {filters.ratingMin.toFixed(1)}</span>
          </div>
          <input
            type="range" min={0} max={5} step={0.1}
            value={filters.ratingMin}
            onChange={e => setFilters((f: any) => ({ ...f, ratingMin: Number(e.target.value) }))}
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: C.textMuted }}>Max Rating</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.gold }}>★ {filters.ratingMax.toFixed(1)}</span>
          </div>
          <input
            type="range" min={0} max={5} step={0.1}
            value={filters.ratingMax}
            onChange={e => setFilters((f: any) => ({ ...f, ratingMax: Number(e.target.value) }))}
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div style={{ borderTop: `1px solid ${C.border}`, marginBottom: 24 }} />

      {/* Role */}
      <div style={{ marginBottom: 20 }}>
        <p style={{
          fontSize: 11, fontWeight: 700, color: C.textMuted,
          textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px',
        }}>
          Role / Profession
        </p>
        <select
          value={filters.role}
          onChange={e => setFilters((f: any) => ({ ...f, role: e.target.value }))}
          style={{
            width: '100%', background: C.secondary, color: C.textPrimary,
            border: `1px solid ${C.border}`, borderRadius: 8, padding: '9px 12px',
            fontSize: 13, outline: 'none', cursor: 'pointer',
          }}
        >
          <option value="">All Roles</option>
          {roles.map(role => <option key={role} value={role}>{role}</option>)}
        </select>
      </div>

      {/* Location */}
      <div style={{ marginBottom: 28 }}>
        <p style={{
          fontSize: 11, fontWeight: 700, color: C.textMuted,
          textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px',
        }}>
          Location
        </p>
        <select
          value={filters.location}
          onChange={e => setFilters((f: any) => ({ ...f, location: e.target.value }))}
          style={{
            width: '100%', background: C.secondary, color: C.textPrimary,
            border: `1px solid ${C.border}`, borderRadius: 8, padding: '9px 12px',
            fontSize: 13, outline: 'none', cursor: 'pointer',
          }}
        >
          <option value="">All Locations</option>
          {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>
      </div>

      {/* Reset */}
      <button
        onClick={resetFilters}
        style={{
          width: '100%', padding: '10px', borderRadius: 8,
          background: 'transparent', border: `1px solid ${C.border}`,
          color: C.textMuted, fontWeight: 600, fontSize: 13, cursor: 'pointer',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = C.borderHover;
          (e.currentTarget as HTMLButtonElement).style.color = C.textSecondary;
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = C.border;
          (e.currentTarget as HTMLButtonElement).style.color = C.textMuted;
        }}
      >
        Reset Filters
      </button>

      <div style={{ flex: 1 }} />

      <Link
        href="/dashboard"
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          color: C.textMuted, fontSize: 13, fontWeight: 500,
          marginTop: 32, padding: '10px 12px', borderRadius: 8,
          background: 'rgba(255,255,255,0.03)', border: `1px solid ${C.border}`,
        }}
      >
        <span>📋</span> My Bookings
      </Link>
    </aside>
  );
}

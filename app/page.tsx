"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #0e0e1a 50%, #12121e 100%)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Nav */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 48px',
        borderBottom: '1px solid #2d2d4a',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#f59e0b', letterSpacing: '-0.5px' }}>
            🎬
          </span>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.5px' }}>
            BrowseCrew
          </span>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <Link href="/browse-crew" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Browse</Link>
          <Link href="/dashboard" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>My Bookings</Link>
        </div>
      </nav>

      {/* Hero */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        textAlign: 'center',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: 99,
          padding: '6px 16px',
          marginBottom: 32,
        }}>
          <span style={{ color: '#f59e0b', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            ✦ Verified Professionals Only
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-1.5px',
          marginBottom: 24,
          maxWidth: 700,
        }}>
          <span style={{ color: '#f1f5f9' }}>Find the Perfect</span>
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #f59e0b, #f97316)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Film Crew</span>
        </h1>

        <p style={{
          color: '#94a3b8',
          fontSize: 18,
          lineHeight: 1.7,
          maxWidth: 540,
          marginBottom: 48,
        }}>
          Connect with verified directors, cinematographers, sound mixers, and more. Book the best crew for your next production — fast and easy.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/browse-crew" style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '16px 36px',
              borderRadius: 12,
              background: 'linear-gradient(135deg, #f59e0b, #f97316)',
              color: '#0a0a0f',
              fontWeight: 700,
              fontSize: 16,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0 40px rgba(245, 158, 11, 0.25)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 60px rgba(245,158,11,0.35)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(245,158,11,0.25)';
              }}
            >
              Browse Crew →
            </button>
          </Link>
          <Link href="/dashboard" style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '16px 36px',
              borderRadius: 12,
              background: 'transparent',
              color: '#f1f5f9',
              fontWeight: 600,
              fontSize: 16,
              border: '1px solid #2d2d4a',
              cursor: 'pointer',
              transition: 'border-color 0.2s, background 0.2s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#4b5563';
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#2d2d4a';
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              }}
            >
              My Bookings
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          gap: 48,
          marginTop: 80,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {[
            { num: '10+', label: 'Verified Professionals' },
            { num: '5+', label: 'Crew Roles' },
            { num: '4', label: 'Major Cities' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#f59e0b' }}>{stat.num}</div>
              <div style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '24px',
        color: '#374151',
        fontSize: 13,
        borderTop: '1px solid #1a1a2e',
      }}>
        © 2026 BrowseCrew · All rights reserved
      </footer>
    </div>
  );
}

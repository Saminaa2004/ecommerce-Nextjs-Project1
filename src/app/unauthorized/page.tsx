'use client'
import React, { useEffect, useState } from 'react'

const Unauthorize = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0f',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Georgia', serif",
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,60,60,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,60,60,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Glowing orb */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(220,38,38,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative',
        textAlign: 'center',
        maxWidth: '520px',
        padding: '0 2rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}>
        {/* Lock icon */}
        <div style={{
          width: '72px',
          height: '72px',
          margin: '0 auto 2.5rem',
          border: '2px solid rgba(220,38,38,0.6)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(220,38,38,0.2), inset 0 0 20px rgba(220,38,38,0.05)',
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(220,38,38,0.9)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>

        {/* Error code */}
        <p style={{
          fontFamily: "'Courier New', monospace",
          fontSize: '0.75rem',
          letterSpacing: '0.25em',
          color: 'rgba(220,38,38,0.7)',
          margin: '0 0 1rem',
          textTransform: 'uppercase',
        }}>
          Error 401
        </p>

        {/* Heading */}
        <h1 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
          fontWeight: 400,
          color: '#f5f5f0',
          margin: '0 0 1.25rem',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
        }}>
          Unauthorized<br />
          <span style={{ color: 'rgba(245,245,240,0.35)', fontStyle: 'italic' }}>Access</span>
        </h1>

        {/* Divider */}
        <div style={{
          width: '40px',
          height: '1px',
          background: 'rgba(220,38,38,0.5)',
          margin: '1.75rem auto',
        }} />

        {/* Description */}
        <p style={{
          fontSize: '0.95rem',
          color: 'rgba(245,245,240,0.45)',
          lineHeight: 1.75,
          margin: '0 0 2.5rem',
          fontFamily: "'Georgia', serif",
        }}>
          You don&apos;t have permission to view this page.
          Please sign in with an authorized account or contact your administrator.
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="/login"
            style={{
              display: 'inline-block',
              padding: '0.75rem 2rem',
              background: 'rgba(220,38,38,0.9)',
              color: '#fff',
              textDecoration: 'none',
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontFamily: "'Courier New', monospace",
              border: '1px solid transparent',
              cursor: 'pointer',
              transition: 'background 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(220,38,38,1)'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(220,38,38,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(220,38,38,0.9)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Sign In
          </a>

          <a
            href="/"
            style={{
              display: 'inline-block',
              padding: '0.75rem 2rem',
              background: 'transparent',
              color: 'rgba(245,245,240,0.5)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontFamily: "'Courier New', monospace",
              border: '1px solid rgba(245,245,240,0.15)',
              cursor: 'pointer',
              transition: 'color 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'rgba(245,245,240,0.85)'
              e.currentTarget.style.borderColor = 'rgba(245,245,240,0.35)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'rgba(245,245,240,0.5)'
              e.currentTarget.style.borderColor = 'rgba(245,245,240,0.15)'
            }}
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  )
}

export default Unauthorize
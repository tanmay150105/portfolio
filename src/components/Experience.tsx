import React from 'react';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 px-6"
      style={{ background: 'white' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4" style={{ color: 'var(--deep-navy)' }}>
            Experience
          </h2>
          <div
            className="w-24 h-1 mx-auto rounded-full"
            style={{ background: 'var(--primary-mint)' }}
          />
        </div>

        <div className="mx-auto max-w-3xl">

          {/* Company + certificate badge */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <p style={{ color: 'var(--light-gray)', fontSize: '0.95rem', margin: 0, fontFamily:'inherit' }}>
              CodeAlpha — Virtual Internship Program
            </p>
            <span
              className="px-2 py-0.5 rounded text-xs"
              style={{
                background: 'rgba(34, 197, 94, 0.1)',
                color: '#16a34a',
                fontWeight: 600,
                border: '1px solid rgba(34, 197, 94, 0.25)',
              }}
            >
              ✓ Completion Certificate Awarded
            </span>
          </div>

          {/* Timeline + Glimpse */}
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'stretch' }}>

            {/* Left: two dots + connecting line */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              flexShrink: 0,
            }}>
              {/* Top dot + label */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: 13,
                  height: 13,
                  borderRadius: '50%',
                  background: 'var(--primary-mint)',
                  boxShadow: '0 0 0 4px rgba(59, 186, 156, 0.15)',
                  flexShrink: 0,
                }} />
                <span style={{
                  color: 'var(--primary-mint)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  marginTop: '4px',
                  letterSpacing: '0.05em',
                }}>
                  July 2025
                </span>
              </div>

              {/* Connecting line */}
              <div style={{
                flex: 1,
                width: 2,
                background: 'var(--primary-mint)',
                opacity: 0.25,
                margin: '6px 0',
                minHeight: '1rem',
              }} />

              {/* Bottom dot + label */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{
                  color: 'var(--primary-mint)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  marginBottom: '4px',
                  letterSpacing: '0.05em',
                }}>
                  Aug 2025
                </span>
                <div style={{
                  width: 13,
                  height: 13,
                  borderRadius: '50%',
                  background: 'var(--primary-mint)',
                  boxShadow: '0 0 0 4px rgba(59, 186, 156, 0.15)',
                  flexShrink: 0,
                }} />
              </div>
            </div>

            {/* Right: glimpse — content height drives timeline height */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
              <p style={{
                color: 'var(--light-gray)',
                lineHeight: 1.75,
                margin: 0,
              }}>
                Received a custom project brief and independently delivered <strong style={{ color: 'var(--deep-navy)' }}>TechStore</strong> — a full-stack
                e-commerce platform — within the internship timeline with zero team support. Built the complete
                backend (Node.js/Express, MySQL, JWT auth) and a Vanilla JS frontend under MVC architecture,
                managing every stage of the delivery lifecycle solo: requirements, design, implementation, and
                testing. Project approved and completion certificate awarded by CodeAlpha.
              </p>
            </div>

          </div>

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '1.5rem' }}>
            {['Node.js', 'Express.js', 'MySQL', 'JWT', 'Vanilla JS', 'MVC'].map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full"
                style={{
                  background: 'var(--slate-gray)',
                  color: 'white',
                  fontSize: '0.8rem',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
'use client';

import React, { useState } from 'react';

const COLORS = {
  bg: '#0A0E17',
  bgCard: '#151D2E',
  bgElevated: '#1A2338',
  border: '#1E293B',
  borderSubtle: '#12192A',
  textPrimary: '#F0F2F5',
  textSecondary: '#B4BBC9',
  textTertiary: '#6C7689',
  blue: '#3B82F6',
  blueGlow: '#3B82F615',
  purple: '#7C3AED',
  green: '#10B981',
  amber: '#F59E0B',
  red: '#EF4444',
  cyan: '#06B6D4',
};

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleWaitlist(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    const subject = encodeURIComponent('Nuvori Care — Waitlist');
    const body = encodeURIComponent(`Please add me to the waitlist.\n\nEmail: ${email}`);
    window.location.href = `mailto:hello@nuvori.com.au?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <div style={{ background: COLORS.bg, color: COLORS.textPrimary, minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.purple})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 900, color: '#fff' }}>NC</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Nuvori Care</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <a href="#features" style={{ color: COLORS.textSecondary, fontSize: 14, fontWeight: 500 }}>Features</a>
          <a href="#pricing" style={{ color: COLORS.textSecondary, fontSize: 14, fontWeight: 500 }}>Pricing</a>
          <a href="https://www.nuvoriapp.com/login" style={{ color: COLORS.textSecondary, fontSize: 14, fontWeight: 500 }}>Sign in</a>
          <a href="mailto:hello@nuvori.com.au?subject=Book%20a%20demo" style={{ padding: '10px 18px', borderRadius: 8, background: COLORS.blue, color: '#fff', fontSize: 14, fontWeight: 600 }}>Book a demo</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 32px 100px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', padding: '6px 14px', borderRadius: 999, background: COLORS.blueGlow, border: `1px solid ${COLORS.blue}30`, fontSize: 12, fontWeight: 600, color: COLORS.blue, marginBottom: 24 }}>
          Pre-launch · Founding member spots available
        </div>
        <h1 style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1, marginBottom: 24, letterSpacing: -1.5 }}>
          NDIS SIL software<br />
          <span style={{ background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.purple})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>built around the actual work.</span>
        </h1>
        <p style={{ fontSize: 19, color: COLORS.textSecondary, maxWidth: 680, margin: '0 auto 40px', lineHeight: 1.6 }}>
          For SIL providers still running on Excel rosters, Outlook emails, and WhatsApp group chats. Three things, done properly — rostering, timesheets that feed payroll, and incident reporting with the 24-hour NDIS clock built in.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="mailto:hello@nuvori.com.au?subject=Book%20a%2020-minute%20demo" style={{ padding: '14px 28px', borderRadius: 10, background: COLORS.blue, color: '#fff', fontSize: 15, fontWeight: 600, boxShadow: `0 8px 24px ${COLORS.blue}40` }}>
            Book a 20-min demo →
          </a>
          <a href="#pricing" style={{ padding: '14px 28px', borderRadius: 10, background: COLORS.bgCard, color: COLORS.textPrimary, fontSize: 15, fontWeight: 600, border: `1px solid ${COLORS.border}` }}>
            See pricing
          </a>
        </div>
        <div style={{ marginTop: 40, fontSize: 13, color: COLORS.textTertiary }}>
          Built in Sydney · Australian-owned · Data stored in ap-southeast-2
        </div>
      </section>

      {/* The 3 problems we solve */}
      <section style={{ background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, padding: '80px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.blue, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 }}>What Nuvori does</div>
            <h2 style={{ fontSize: 38, fontWeight: 800, marginBottom: 16, letterSpacing: -0.5 }}>Three things, done properly.</h2>
            <p style={{ fontSize: 16, color: COLORS.textSecondary, maxWidth: 600, margin: '0 auto' }}>
              Most NDIS software tries to do fifty things and does none of them well. Nuvori focuses on the three that eat the most hours per week.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {/* Feature 1: Rostering */}
            <div style={{ padding: '32px 28px', borderRadius: 16, background: COLORS.bgElevated, border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: 'inline-flex', width: 44, height: 44, borderRadius: 12, background: `${COLORS.blue}20`, alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 20 }}>📅</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Rostering that understands SIL</h3>
              <p style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.7, marginBottom: 16 }}>
                Sleepovers, broken shifts, active nights, SCHADS break rules. Drag-and-drop week view. Conflict detection built in.
              </p>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.blue }}>The shift-fill workflow</div>
              <p style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 6, lineHeight: 1.6 }}>
                When a worker calls in sick, Nuvori automatically sends SMS and push notifications to qualified available staff. First to accept gets the shift. No more texting eight people from your phone at 6am.
              </p>
            </div>

            {/* Feature 2: Timesheets → Payroll */}
            <div style={{ padding: '32px 28px', borderRadius: 16, background: COLORS.bgElevated, border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: 'inline-flex', width: 44, height: 44, borderRadius: 12, background: `${COLORS.green}20`, alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 20 }}>⏱️</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Timesheets that feed payroll</h3>
              <p style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.7, marginBottom: 16 }}>
                Workers clock in with GPS. Hours are calculated against SCHADS automatically — penalties, sleepover allowances, broken-shift loadings. Managers approve in bulk.
              </p>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.green }}>The payroll export</div>
              <p style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 6, lineHeight: 1.6 }}>
                One CSV that imports straight into your bookkeeper's accounting software. Replaces the Sunday-night spreadsheet reconciliation that takes hours.
              </p>
            </div>

            {/* Feature 3: Incidents */}
            <div style={{ padding: '32px 28px', borderRadius: 16, background: COLORS.bgElevated, border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: 'inline-flex', width: 44, height: 44, borderRadius: 12, background: `${COLORS.amber}20`, alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 20 }}>🚨</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Incident reporting with a deadline clock</h3>
              <p style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.7, marginBottom: 16 }}>
                Reportable incidents trigger a 24-hour countdown on the dashboard. Escalation alerts at 6-hour, 2-hour, and overdue. The NDIS Commission submission draft is generated from your incident data.
              </p>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.amber }}>Built-in NDIS procedure</div>
              <p style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 6, lineHeight: 1.6 }}>
                The 7-step reporting procedure is embedded in every incident. Your team never has to remember what comes next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's different */}
      <section id="features" style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.purple, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 }}>Why it's different</div>
          <h2 style={{ fontSize: 38, fontWeight: 800, marginBottom: 16, letterSpacing: -0.5 }}>Built for the houses, not the boardroom.</h2>
          <p style={{ fontSize: 16, color: COLORS.textSecondary, maxWidth: 640, margin: '0 auto' }}>
            Nuvori is built in Sydney by a team with direct SIL floor experience. Every feature exists because someone on a night shift has needed it.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {[
            { icon: '🇦🇺', title: 'Australian-owned, Sydney-hosted', desc: 'All data stored in the ap-southeast-2 region. NDIS Practice Standards aligned by design.' },
            { icon: '📱', title: 'Mobile-first for workers', desc: 'Native iOS and Android apps. Biometric login, GPS clock-in, works where your houses are.' },
            { icon: '🔒', title: 'Shift-based access control', desc: 'Workers only see participant information while actively on shift at that location. Access revokes on clock-out.' },
            { icon: '💡', title: 'Clear, honest pricing', desc: 'Flat per-user pricing. No setup fees. No lock-in. No "contact sales for Enterprise" games.' },
            { icon: '📋', title: 'SCHADS awareness', desc: 'Penalty rates, sleepover allowances, broken-shift loadings calculated automatically against the current award.' },
            { icon: '🔐', title: 'Audit-ready from day one', desc: 'Immutable activity logs, document expiry tracking, and worker screening alerts built in.' },
          ].map(f => (
            <div key={f.title} style={{ padding: '24px 22px', borderRadius: 14, background: COLORS.bgCard, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 22, marginBottom: 14 }}>{f.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Time and money saved */}
      <section style={{ background: `linear-gradient(180deg, ${COLORS.bg}, ${COLORS.bgCard})`, borderTop: `1px solid ${COLORS.border}`, padding: '80px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.green, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 }}>Why it matters</div>
            <h2 style={{ fontSize: 38, fontWeight: 800, marginBottom: 16, letterSpacing: -0.5 }}>Hours back every week. Risk removed every shift.</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            <div style={{ padding: '28px 24px', borderRadius: 14, background: COLORS.bgElevated, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.green, marginBottom: 8 }}>~5 hrs</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>saved per week on rostering</div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.6 }}>
                One-click roster copy, drag-and-drop edits, and automated shift-fill replace the Excel-and-WhatsApp loop.
              </div>
            </div>

            <div style={{ padding: '28px 24px', borderRadius: 14, background: COLORS.bgElevated, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.green, marginBottom: 8 }}>~90%</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>faster payroll preparation</div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.6 }}>
                Fortnightly payroll prep that takes 3 hours in spreadsheets takes 15 minutes with SCHADS-aware exports.
              </div>
            </div>

            <div style={{ padding: '28px 24px', borderRadius: 14, background: COLORS.bgElevated, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.green, marginBottom: 8 }}>0</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>missed 24-hour NDIS deadlines</div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.6 }}>
                Countdown timers and escalation alerts mean reportable incidents never slip through the cracks.
              </div>
            </div>

            <div style={{ padding: '28px 24px', borderRadius: 14, background: COLORS.bgElevated, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.green, marginBottom: 8 }}>1 source</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>of truth for your team</div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.6 }}>
                Replaces Excel rosters, Outlook emails, WhatsApp groups, and paper incident forms with one system everyone uses.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ maxWidth: 1000, margin: '0 auto', padding: '100px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.amber, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 }}>Pricing</div>
          <h2 style={{ fontSize: 38, fontWeight: 800, marginBottom: 16, letterSpacing: -0.5 }}>Simple pricing. No surprises.</h2>
          <p style={{ fontSize: 16, color: COLORS.textSecondary, maxWidth: 600, margin: '0 auto' }}>
            One price. No tiers. No "Enterprise plan, contact sales" traps. Built for SIL providers running 5–50 staff.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, maxWidth: 900, margin: '0 auto' }}>
          {/* Standard */}
          <div style={{ padding: '36px 30px', borderRadius: 18, background: COLORS.bgCard, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textTertiary, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10 }}>Standard</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 48, fontWeight: 800 }}>$10</span>
              <span style={{ fontSize: 14, color: COLORS.textSecondary }}>/ user / month</span>
            </div>
            <div style={{ fontSize: 13, color: COLORS.textTertiary, marginBottom: 24 }}>Minimum 5 users · $50/month floor</div>
            <ul style={{ listStyle: 'none', marginBottom: 28 }}>
              {['Manager dashboard', 'iOS + Android worker apps', 'SCHADS-aware rostering', 'Timesheet approval + payroll export', 'Incident workflow + NDIS deadlines', 'Document management', 'Email support'].map(item => (
                <li key={item} style={{ padding: '8px 0', fontSize: 14, color: COLORS.textSecondary, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: COLORS.green }}>✓</span>{item}
                </li>
              ))}
            </ul>
            <a href="mailto:hello@nuvori.com.au?subject=Book%20a%20demo" style={{ display: 'block', textAlign: 'center', padding: '14px 20px', borderRadius: 10, background: COLORS.bgElevated, color: COLORS.textPrimary, fontSize: 14, fontWeight: 600, border: `1px solid ${COLORS.border}` }}>
              Book a demo
            </a>
          </div>

          {/* Founding member */}
          <div style={{ padding: '36px 30px', borderRadius: 18, background: `linear-gradient(135deg, ${COLORS.blue}15, ${COLORS.purple}15)`, border: `2px solid ${COLORS.blue}`, position: 'relative' }}>
            <div style={{ position: 'absolute', top: -12, left: 30, padding: '4px 12px', borderRadius: 999, background: COLORS.blue, fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: 0.6 }}>FOUNDING MEMBER</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.blue, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10 }}>First 5 providers</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 48, fontWeight: 800 }}>$5</span>
              <span style={{ fontSize: 14, color: COLORS.textSecondary }}>/ user / month, for life</span>
            </div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 24 }}>6-month free trial · Locked-in pricing · Roadmap input</div>
            <ul style={{ listStyle: 'none', marginBottom: 28 }}>
              {['Everything in Standard', '6 months free to start', '50% discount locked for life', 'Direct input on product roadmap', 'Named on the Founders page (optional)', 'Priority support + implementation help'].map(item => (
                <li key={item} style={{ padding: '8px 0', fontSize: 14, color: COLORS.textSecondary, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: COLORS.blue }}>✓</span>{item}
                </li>
              ))}
            </ul>
            <a href="mailto:hello@nuvori.com.au?subject=Founding%20Member%20interest" style={{ display: 'block', textAlign: 'center', padding: '14px 20px', borderRadius: 10, background: COLORS.blue, color: '#fff', fontSize: 14, fontWeight: 600 }}>
              Claim founding member spot →
            </a>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 40, fontSize: 14, color: COLORS.textTertiary }}>
          Need more than 50 staff? <a href="mailto:hello@nuvori.com.au" style={{ color: COLORS.blue }}>Get in touch</a> — we'll sort something sensible.
        </div>
      </section>

      {/* Trust / Built by block */}
      <section style={{ background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, padding: '70px 0' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 32px', textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.cyan, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 }}>About Nuvori</div>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 20, letterSpacing: -0.5 }}>Built by a team with NDIS management experience.</h2>
          <p style={{ fontSize: 16, color: COLORS.textSecondary, lineHeight: 1.7 }}>
            Most NDIS software is designed by engineers who've never managed a house or run a shift. Nuvori is different — we've done the work. We know the difference between a theoretical feature and one that actually holds up on a Friday night when half the roster has gone home.
          </p>
          <p style={{ fontSize: 16, color: COLORS.textSecondary, lineHeight: 1.7, marginTop: 16 }}>
            We started Nuvori because every existing option was either priced for 500-staff organisations or felt like it was written for aged-care hospitals rather than disability houses. SIL deserves software of its own.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '100px 32px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 20, letterSpacing: -0.5, lineHeight: 1.2 }}>
          See it working in <span style={{ background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.purple})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>20 minutes.</span>
        </h2>
        <p style={{ fontSize: 17, color: COLORS.textSecondary, marginBottom: 32, maxWidth: 600, margin: '0 auto 32px' }}>
          Book a short demo. No pitch deck. Just the product, your questions, and an honest conversation about whether it fits.
        </p>
        <a href="mailto:hello@nuvori.com.au?subject=Book%20a%2020-minute%20demo" style={{ display: 'inline-block', padding: '16px 36px', borderRadius: 12, background: COLORS.blue, color: '#fff', fontSize: 16, fontWeight: 600, boxShadow: `0 12px 32px ${COLORS.blue}40`, marginBottom: 24 }}>
          Book a demo →
        </a>

        <div style={{ marginTop: 40, padding: '24px 28px', borderRadius: 14, background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, maxWidth: 480, margin: '40px auto 0' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textTertiary, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 }}>Not ready? Join the waitlist</div>
          {submitted ? (
            <div style={{ fontSize: 14, color: COLORS.green }}>Thanks — we'll be in touch.</div>
          ) : (
            <form onSubmit={handleWaitlist} style={{ display: 'flex', gap: 8 }}>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={{ flex: 1, padding: '12px 16px', borderRadius: 10, border: `1px solid ${COLORS.border}`, background: COLORS.bgElevated, color: COLORS.textPrimary, fontSize: 14, outline: 'none' }} />
              <button type="submit" style={{ padding: '12px 20px', borderRadius: 10, border: 'none', background: COLORS.blue, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Join</button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}`, padding: '50px 0 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.purple})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 900, color: '#fff' }}>NC</div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>Nuvori Care</div>
              </div>
              <div style={{ fontSize: 13, color: COLORS.textTertiary, lineHeight: 1.7 }}>
                Purpose-built NDIS software for Supported Independent Living providers. Australian owned. Sydney hosted.
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textTertiary, marginBottom: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Product</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a href="#features" style={{ fontSize: 13, color: COLORS.textSecondary }}>Features</a>
                <a href="#pricing" style={{ fontSize: 13, color: COLORS.textSecondary }}>Pricing</a>
                <a href="https://www.nuvoriapp.com/login" style={{ fontSize: 13, color: COLORS.textSecondary }}>Sign in</a>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textTertiary, marginBottom: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Company</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a href="mailto:hello@nuvori.com.au" style={{ fontSize: 13, color: COLORS.textSecondary }}>hello@nuvori.com.au</a>
                <a href="mailto:support@nuvori.com.au" style={{ fontSize: 13, color: COLORS.textSecondary }}>support@nuvori.com.au</a>
                <a href="/privacy" style={{ fontSize: 13, color: COLORS.textSecondary }}>Privacy Policy</a>
                <a href="/terms" style={{ fontSize: 13, color: COLORS.textSecondary }}>Terms of Service</a>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textTertiary, marginBottom: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Registration</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: COLORS.textSecondary }}>
                <div>Nuvori Technologies Pty Ltd</div>
                <div>ACN 664 706 576</div>
                <div>ABN 19 664 706 576</div>
                <div>Sydney, Australia</div>
              </div>
            </div>
          </div>

          <div style={{ paddingTop: 28, borderTop: `1px solid ${COLORS.border}`, fontSize: 12, color: COLORS.textTertiary, textAlign: 'center' }}>
            © 2026 Nuvori Technologies Pty Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

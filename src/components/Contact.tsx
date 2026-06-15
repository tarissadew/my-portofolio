import { useEffect, useRef, useState } from 'react'
import type { ReactNode, ChangeEvent, FormEvent } from 'react'

/* ─── Theme ─── */
const dark   = '#141414'
const dark2  = '#1a1a1a'
const dark3  = '#1f1f1f'
const wine   = '#721c24'
const wineL  = '#8a2032'
const wineXL = '#a83040'
const wineFaint = 'rgba(114,28,36,0.10)'

/* ─── Scroll Reveal ─── */
const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible] as const
}

interface RevealProps { children: ReactNode; dir?: 'up' | 'left' | 'right'; delay?: number }
const Reveal = ({ children, dir = 'up', delay = 0 }: RevealProps) => {
  const [ref, vis] = useScrollReveal()
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? 'translate(0,0)'
        : dir === 'left' ? 'translateX(-40px)'
        : dir === 'right' ? 'translateX(40px)'
        : 'translateY(36px)',
      transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
    }}>
      {children}
    </div>
  )
}

/* ─── Input Field ─── */
interface FieldProps {
  label: string; required?: boolean; type?: string
  placeholder: string; value: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  multiline?: boolean; rows?: number
}
const Field = ({ label, required, type = 'text', placeholder, value, onChange, multiline, rows = 5 }: FieldProps) => {
  const [focused, setFocused] = useState(false)
  const base: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box',
    background: dark3,
    border: `1px solid ${focused ? wineL : '#2a2a2a'}`,
    borderRadius: 12, padding: '12px 16px',
    fontSize: 14, color: '#d0d0d0',
    outline: 'none', fontFamily: "'DM Sans', sans-serif",
    transition: 'border-color 0.25s, box-shadow 0.25s',
    boxShadow: focused ? `0 0 0 3px ${wine}22` : 'none',
    resize: multiline ? 'vertical' : undefined,
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {label}{required && <span style={{ color: wine, marginLeft: 4 }}>*</span>}
      </label>
      {multiline
        ? <textarea
            rows={rows} style={base} placeholder={placeholder} value={value}
            onChange={onChange} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          />
        : <input
            type={type} style={base} placeholder={placeholder} value={value}
            onChange={onChange} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          />
      }
    </div>
  )
}

/* ─── Social Icon Button ─── */
const SocialBtn = ({ href, label, children }: { href: string; label: string; children: ReactNode }) => {
  const [hov, setHov] = useState(false)
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        width: 44, height: 44, borderRadius: 12,
        border: `1px solid ${hov ? wineL : '#2a2a2a'}`,
        background: hov ? wineFaint : dark3,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: hov ? wineXL : '#666',
        transition: 'all 0.25s', textDecoration: 'none',
        transform: hov ? 'translateY(-3px)' : 'translateY(0)',
      }}>
      {children}
    </a>
  )
}

/* ─── Info Row ─── */
const InfoRow = ({ icon, sub, main }: { icon: ReactNode; sub: string; main: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
    <div style={{
      width: 40, height: 40, borderRadius: 10, flexShrink: 0,
      border: `1px solid ${wine}40`, background: wineFaint,
      display: 'flex', alignItems: 'center', justifyContent: 'center', color: wineL,
    }}>{icon}</div>
    <div>
      <p style={{ fontSize: 11, color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase', margin: 0 }}>{sub}</p>
      <p style={{ fontSize: 14, color: '#d0d0d0', fontWeight: 500, margin: '2px 0 0' }}>{main}</p>
    </div>
  </div>
)

/* ─── Main Component ─── */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const update = (field: string) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))

  const EMAILJS_SERVICE_ID  = 'service_lsaxr7u'
  const EMAILJS_TEMPLATE_ID = 'template_r35liib'
  const EMAILJS_PUBLIC_KEY  = 'jm-qf0t83WAvdMc6t'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')

    try {
      // Dynamically load EmailJS SDK
      const emailjs = await import('@emailjs/browser').catch(() => null)

      if (emailjs) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name:  form.name,
            from_email: form.email,
            subject:    form.subject,
            message:    form.message,
            to_name:    'Tarissa',
          },
          EMAILJS_PUBLIC_KEY
        )
        setStatus('sent')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        // Fallback: mailto (opens email client) — no SDK needed
        window.location.href =
          `mailto:assiratarissa@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
            `Dari: ${form.name} (${form.email})\n\n${form.message}`
          )}`
        setStatus('sent')
      }
    } catch {
      setStatus('error')
    }
  }

  const sending = status === 'sending'
  const sent    = status === 'sent'
  const errored = status === 'error'

  return (
    <section
      id="contact"
      style={{
        background: dark,
        padding: '100px 48px',
        fontFamily: "'DM Sans', sans-serif",
        overflow: 'hidden',
        position: 'relative',
        minHeight: '100vh',
      }}
    >
      <style>{`
        @keyframes spinSlow  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes floatY    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes pulseDot  { 0%,100%{transform:scale(1);opacity:.7} 50%{transform:scale(2);opacity:0} }
        @keyframes dash      { to{stroke-dashoffset:-40} }
        @keyframes shimmer   {
          0%   { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        .send-btn {
          width: 100%; padding: 15px 0;
          border-radius: 12px; border: none; cursor: pointer;
          font-size: 14px; font-weight: 600; letter-spacing: 0.06em;
          font-family: 'DM Sans', sans-serif;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .send-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(114,28,36,0.35);
        }
        .send-btn:active:not(:disabled) { transform: translateY(0); }
        .send-btn:disabled { cursor: not-allowed; opacity: 0.7; }
        input::placeholder, textarea::placeholder { color: #3a3a3a; }
        input::-webkit-scrollbar, textarea::-webkit-scrollbar { width: 4px; }
        textarea::-webkit-scrollbar-track { background: #1f1f1f; }
        textarea::-webkit-scrollbar-thumb { background: ${wine}60; border-radius: 99px; }
      `}</style>

      {/* ── Red top bar ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(90deg, transparent, ${wine}, ${wineL}, transparent)`,
      }}/>

      {/* ── Decorative rings ── */}
      {[
        { w:280, h:280, top:-110, left:-100 },
        { w:180, h:180, bottom:80, right:60 },
        { w:100, h:100, top:'40%', left:40 },
      ].map((s, i) => (
        <div key={i} style={{
          position:'absolute', borderRadius:'50%',
          border:`1.5px solid ${wine}18`,
          width:s.w, height:s.h,
          top:s.top, left:s.left, bottom:(s as any).bottom, right:(s as any).right,
          pointerEvents:'none',
        }}/>
      ))}

      {/* ── Spinning dashed ring ── */}
      <svg width="110" height="110" style={{ position:'absolute', top:40, right:60, opacity:0.18, animation:'spinSlow 24s linear infinite' }} viewBox="0 0 110 110">
        <circle cx="55" cy="55" r="50" fill="none" stroke={wine} strokeWidth="1.5" strokeDasharray="7 5"/>
      </svg>

      {/* ── Second slower ring ── */}
      <svg width="60" height="60" style={{ position:'absolute', bottom:160, left:80, opacity:0.12, animation:'spinSlow 18s linear infinite reverse' }} viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="27" fill="none" stroke={wineL} strokeWidth="1.2" strokeDasharray="4 4"/>
      </svg>

      {/* ── Floating dot accents ── */}
      {[
        { w:10, h:10, top:140, left:110, delay:'0s', dur:'5s' },
        { w:6,  h:6,  bottom:130, right:150, delay:'1.5s', dur:'4s' },
        { w:8,  h:8,  top:'45%', right:90,  delay:'0.8s', dur:'6s' },
      ].map((d, i) => (
        <div key={i} style={{
          position:'absolute', borderRadius:'50%', background:wine,
          width:d.w, height:d.h,
          top:d.top, left:(d as any).left, bottom:(d as any).bottom, right:(d as any).right,
          opacity:0.45,
          animation:`floatY ${d.dur} ease-in-out infinite ${d.delay}`,
          pointerEvents:'none',
        }}/>
      ))}

      {/* ── Pulsing dot ── */}
      <div style={{ position:'absolute', top:220, right:180, pointerEvents:'none' }}>
        <div style={{ width:8, height:8, borderRadius:'50%', background:wine, animation:'pulseDot 2.8s ease-in-out infinite' }}/>
      </div>
      <div style={{ position:'absolute', bottom:200, left:180, pointerEvents:'none' }}>
        <div style={{ width:6, height:6, borderRadius:'50%', background:wineL, animation:'pulseDot 3.2s ease-in-out infinite 1s' }}/>
      </div>

      {/* ── ✦ symbols ── */}
      {[
        { top:85, right:'43%', fs:22, delay:'0.5s', op:0.35 },
        { bottom:110, left:'37%', fs:14, delay:'2s', op:0.25 },
        { top:'43%', left:68, fs:10, delay:'1s', op:0.2 },
        { bottom:200, right:220, fs:12, delay:'3s', op:0.2 },
      ].map((s, i) => (
        <div key={i} style={{
          position:'absolute', color:wine, fontSize:s.fs, opacity:s.op,
          top:s.top, bottom:(s as any).bottom, left:(s as any).left, right:(s as any).right,
          animation:`floatY 5s ease-in-out infinite ${s.delay}`,
          pointerEvents:'none',
        }}>✦</div>
      ))}

      {/* ── Corner brackets ── */}
      <svg width="52" height="52" style={{ position:'absolute', top:52, left:52, opacity:0.3 }} viewBox="0 0 52 52">
        <path d="M4 48 V4 H48" fill="none" stroke={wine} strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <svg width="52" height="52" style={{ position:'absolute', bottom:52, right:52, opacity:0.3 }} viewBox="0 0 52 52">
        <path d="M48 4 V48 H4" fill="none" stroke={wine} strokeWidth="2" strokeLinecap="round"/>
      </svg>

      {/* ── Dashed horizontal accent ── */}
      <svg width="130" height="4" style={{ position:'absolute', top:'50%', left:52, opacity:0.15 }} viewBox="0 0 130 4">
        <line x1="0" y1="2" x2="130" y2="2" stroke={wine} strokeWidth="1.5" strokeDasharray="6 4" style={{ animation:'dash 3s linear infinite' }}/>
      </svg>

      {/* ── Red vertical accent strip ── */}
      <div style={{
        position:'absolute', left:0, top:'20%', bottom:'20%',
        width:2,
        background:`linear-gradient(to bottom, transparent, ${wine}60, ${wine}60, transparent)`,
        pointerEvents:'none',
      }}/>

      {/* ────────── CONTENT ────────── */}
      <div style={{ maxWidth:1200, margin:'0 auto', position:'relative', zIndex:1 }}>

        {/* Section label */}
        <Reveal dir="up" delay={0}>
          <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:56 }}>
            <span style={{ fontSize:11, letterSpacing:'0.22em', color:wine, textTransform:'uppercase', fontWeight:500, whiteSpace:'nowrap' }}>
              Get In Touch
            </span>
            <div style={{ flex:1, height:1, background:'#242424' }}/>
          </div>
        </Reveal>

        {/* Heading */}
        <Reveal dir="left" delay={0.06}>
          <h2 style={{
            fontFamily:'"Playfair Display", serif',
            fontSize:'clamp(36px, 4vw, 56px)',
            fontWeight:700, color:'#f0ece6',
            lineHeight:1.1, marginBottom:12,
          }}>
            Let's build something<br/>
            <em style={{ color:wine }}>remarkable.</em>
          </h2>
        </Reveal>

        <Reveal dir="left" delay={0.12}>
          <p style={{ fontSize:14, color:'#555', lineHeight:1.8, marginBottom:64, maxWidth:520 }}>
            Punya ide, proyek, atau peluang kolaborasi? Kirimkan pesanmu — saya selalu terbuka untuk diskusi kreatif dan tantangan baru.
          </p>
        </Reveal>

        {/* Main 2-col grid */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr 400px',
          gap:40, alignItems:'start',
        }}>

          {/* ── LEFT: Form ── */}
          <Reveal dir="left" delay={0.16}>
            <div style={{
              background:dark2, borderRadius:24,
              border:`1px solid #222`,
              padding:'36px 40px',
              position:'relative', overflow:'hidden',
            }}>
              {/* card top red glow */}
              <div style={{
                position:'absolute', top:0, left:0, right:0, height:2,
                background:`linear-gradient(90deg, transparent, ${wine}, ${wineL}, transparent)`,
              }}/>
              {/* faint circle decoration inside card */}
              <div style={{
                position:'absolute', borderRadius:'50%',
                border:`1px solid ${wine}18`,
                width:200, height:200, top:-80, right:-60,
                pointerEvents:'none',
              }}/>

              <h3 style={{
                fontFamily:'"Playfair Display", serif',
                fontSize:22, fontWeight:700, color:'#f0ece6', marginBottom:28,
              }}>
                Send Me a Message
              </h3>

              <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
                {/* Name + Email row */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                  <Field label="Name" required placeholder="Your full name" value={form.name} onChange={update('name')}/>
                  <Field label="Email" required type="email" placeholder="your.email@example.com" value={form.email} onChange={update('email')}/>
                </div>

                <Field label="Subject" placeholder="What's this about?" value={form.subject} onChange={update('subject')}/>
                <Field label="Message" required multiline rows={6} placeholder="Tell me about your project or opportunity..." value={form.message} onChange={update('message')}/>

                {/* Submit */}
                <button
                  className="send-btn"
                  disabled={sending || sent}
                  onClick={handleSubmit}
                  style={{
                    background: sent
                      ? `linear-gradient(135deg, #1a3a1a, #264d26)`
                      : errored
                      ? `linear-gradient(135deg, #3a1a1a, #4d2626)`
                      : `linear-gradient(135deg, ${wine}, ${wineL}, ${wineXL})`,
                    color: '#fff',
                  }}
                >
                  {sent ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Message Sent!
                    </>
                  ) : errored ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                      </svg>
                      Failed — Try Again
                    </>
                  ) : sending ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ animation:'spinSlow 1s linear infinite' }}>
                        <circle cx="12" cy="12" r="10" strokeDasharray="30 10"/>
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* ── RIGHT: Info cards ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>

            {/* Contact Info card */}
            <Reveal dir="right" delay={0.20}>
              <div style={{
                background:dark2, borderRadius:20,
                border:'1px solid #222', padding:'28px 28px',
                position:'relative', overflow:'hidden',
              }}>
                <div style={{
                  position:'absolute', top:0, left:0, right:0, height:2,
                  background:`linear-gradient(90deg, ${wine}, transparent)`,
                }}/>
                {/* inner ring */}
                <div style={{
                  position:'absolute', borderRadius:'50%',
                  border:`1px solid ${wine}15`,
                  width:120, height:120, bottom:-40, right:-30,
                  pointerEvents:'none',
                }}/>

                <h4 style={{ fontFamily:'"Playfair Display", serif', fontSize:17, fontWeight:700, color:'#f0ece6', marginBottom:22 }}>
                  Contact Information
                </h4>
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                  <InfoRow
                    icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 7 12 13 2 7"/></svg>}
                    sub="Email"
                    main="assiratarissa@gmail.com"
                  />
                  <div style={{ height:1, background:'#1e1e1e' }}/>
                  <InfoRow
                    icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>}
                    sub="Location"
                    main="Surabaya, Indonesia"
                  />
                </div>
              </div>
            </Reveal>

            {/* Follow Me card */}
            <Reveal dir="right" delay={0.26}>
              <div style={{
                background:dark2, borderRadius:20,
                border:'1px solid #222', padding:'28px 28px',
                position:'relative', overflow:'hidden',
              }}>
                <div style={{
                  position:'absolute', top:0, left:0, right:0, height:2,
                  background:`linear-gradient(90deg, ${wineL}, transparent)`,
                }}/>
                <h4 style={{ fontFamily:'"Playfair Display", serif', fontSize:17, fontWeight:700, color:'#f0ece6', marginBottom:20 }}>
                  Follow Me
                </h4>
                <div style={{ display:'flex', gap:12 }}>
                  <SocialBtn href="https://github.com/tarissadew" label="GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  </SocialBtn>
                  <SocialBtn href="www.linkedin.com/in/tarissadewi" label="LinkedIn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </SocialBtn>
                  <SocialBtn href="https://www.instagram.com/tar.rissa_/" label="Instagram">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                    </svg>
                  </SocialBtn>
                </div>
              </div>
            </Reveal>

            {/* Let's Collaborate card */}
            <Reveal dir="right" delay={0.32}>
              <div style={{
                background:`linear-gradient(145deg, ${dark2}, #1d1014)`,
                borderRadius:20,
                border:`1px solid ${wine}35`,
                padding:'28px 28px',
                position:'relative', overflow:'hidden',
              }}>
                {/* glow blob */}
                <div style={{
                  position:'absolute', borderRadius:'50%',
                  background:`radial-gradient(circle, ${wine}25 0%, transparent 70%)`,
                  width:180, height:180, top:-60, right:-60,
                  pointerEvents:'none',
                }}/>
                <div style={{
                  position:'absolute', top:0, left:0, right:0, height:2,
                  background:`linear-gradient(90deg, ${wine}, ${wineXL}, transparent)`,
                }}/>

                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
                  <div style={{
                    width:8, height:8, borderRadius:'50%', background:'#4ade80',
                    animation:'pulseDot 2.5s ease-in-out infinite',
                    boxShadow:'0 0 6px #4ade80',
                  }}/>
                  <h4 style={{ fontFamily:'"Playfair Display", serif', fontSize:17, fontWeight:700, color:'#f0ece6', margin:0 }}>
                    Let's Collaborate!
                  </h4>
                </div>
                <p style={{ fontSize:13, color:'#555', lineHeight:1.75, marginBottom:18 }}>
                  Saya terbuka untuk peluang baru di bidang <strong style={{ color:'#888' }}>UI/UX Design</strong> dan <strong style={{ color:'#888' }}>Frontend Development</strong>. Apakah kamu butuh designer, developer, atau keduanya?
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                  {['UI/UX Design', 'Frontend Dev', 'Figma Prototyping', 'React'].map(tag => (
                    <span key={tag} style={{
                      padding:'4px 12px', borderRadius:99, fontSize:11, fontWeight:500,
                      border:`1px solid ${wine}45`, color:wineL,
                      background:`${wine}12`,
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom quote */}
        <Reveal dir="up" delay={0.38}>
          <div style={{
            marginTop:64,
            borderLeft:`3px solid ${wine}`,
            paddingLeft:20,
            fontStyle:'italic', color:'#2e2e2e',
            fontSize:14, lineHeight:1.8,
          }}>
            "Great things are never done by one person. They're done by a team of people."
          </div>
        </Reveal>
      </div>

      {/* Bottom bar */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:1,
        background:`linear-gradient(90deg, transparent, ${wine}60, transparent)`,
      }}/>
    </section>
  )
}
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const wine = '#721c24'
const wineLight = '#8a2032'
const wineFaint = 'rgba(114,28,36,0.12)'
const dark = '#141414'

/* ─── Scroll Reveal Hook ─── */
const useScrollReveal = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { 
        if (entry.isIntersecting) { 
          setVisible(true); 
          obs.disconnect() 
        } 
      },
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  
  return [ref, visible] as const
}

interface RevealBlockProps {
  children: ReactNode
  dir?: 'up' | 'left' | 'right'
  delay?: number
}

const RevealBlock = ({ children, dir = 'up', delay = 0 }: RevealBlockProps) => {
  const [ref, visible] = useScrollReveal()
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translate(0,0)'
        : dir === 'left' ? 'translateX(-40px)'
        : dir === 'right' ? 'translateX(40px)'
        : 'translateY(40px)',
      transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
    }}>
      {children}
    </div>
  )
}

/* ─── Tool data (Sekarang Menggunakan URL Gambar Langsung!) ─── */
interface Tool { name: string; iconUrl: string }

const designTools: Tool[] = [
  { name: 'Figma',      iconUrl: 'https://cdn.simpleicons.org/figma' },
  { name: 'FigJam',     iconUrl: 'https://cdn.simpleicons.org/figjam' },
  { name: 'Canva',      iconUrl: 'https://cdn.simpleicons.org/canva' },
  { name: 'Photoshop',  iconUrl: 'https://cdn.simpleicons.org/adobephotoshop' },
]

const devTools: Tool[] = [
  { name: 'React',      iconUrl: 'https://cdn.simpleicons.org/react' },
  { name: 'Flutter',    iconUrl: 'https://cdn.simpleicons.org/flutter' },
  { name: 'ASP.NET',    iconUrl: 'https://cdn.simpleicons.org/dotnet' },
  { name: 'C#',         iconUrl: 'https://cdn.simpleicons.org/csharp' },
  { name: 'SQL',        iconUrl: 'https://cdn.simpleicons.org/mysql' },
  { name: 'Git',        iconUrl: 'https://cdn.simpleicons.org/git' },
  { name: 'HTML',       iconUrl: 'https://cdn.simpleicons.org/html5' },
  { name: 'CSS',        iconUrl: 'https://cdn.simpleicons.org/css3' },
  { name: 'JavaScript', iconUrl: 'https://cdn.simpleicons.org/javascript' },
]

/* ─── Tool Card ─── */
const ToolCard = ({ name, iconUrl }: Tool) => {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 10, width: 112, height: 112,
        borderRadius: 20, flexShrink: 0,
        border: `1px solid ${hovered ? wineLight : '#222'}`,
        background: hovered ? 'rgba(114,28,36,0.08)' : '#161616',
        transition: 'all 0.3s ease',
        transform: hovered ? 'translateY(-5px) scale(1.04)' : 'translateY(0) scale(1)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* glow top */}
      <div style={{
        position: 'absolute', top: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 70, height: 2,
        background: `linear-gradient(90deg, transparent, ${wineLight}, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
        borderRadius: 99,
      }} />
      
      {/* Cukup gunakan tag IMG, tidak perlu SVG panjang-panjang */}
      <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={iconUrl} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
      
      <span style={{
        fontSize: 11, fontWeight: 500, color: hovered ? '#ccc' : '#666',
        letterSpacing: '0.05em', transition: 'color 0.3s',
        textAlign: 'center', lineHeight: 1.3,
      }}>
        {name}
      </span>
    </div>
  )
}

/* ─── Marquee Row ─── */
const MarqueeRow = ({ items, reverse = false }: { items: Tool[]; reverse?: boolean }) => {
  const looped = [...items, ...items, ...items, ...items]
  return (
    <div style={{
      overflow: 'hidden',
      WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
      maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
    }}>
      <div style={{
        display: 'flex', gap: 14, width: 'max-content',
        animation: `${reverse ? 'marqueeRev' : 'marquee'} ${reverse ? 20 : 26}s linear infinite`,
      }}>
        {looped.map((t, i) => <ToolCard key={i} {...t} />)}
      </div>
    </div>
  )
}

/* ─── Main Component ─── */
export default function Tools() {
  return (
    <section
      id="tools"
      style={{
        background: dark,
        padding: '100px 48px',
        fontFamily: "'DM Sans', sans-serif",
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marqueeRev {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-14px); }
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50%       { transform: scale(1.8); opacity: 0; }
        }
        @keyframes dash {
          to { stroke-dashoffset: -40; }
        }
      `}</style>

      {/* ── Red accent bar top ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 3,
        background: `linear-gradient(90deg, transparent 0%, ${wine} 30%, ${wineLight} 70%, transparent 100%)`,
      }} />

      {/* ── Large faint ring TL ── */}
      <div style={{
        position: 'absolute', borderRadius: '50%',
        border: `1.5px solid ${wine}22`,
        width: 260, height: 260, top: -100, left: -80,
        pointerEvents: 'none',
      }} />

      {/* ── Medium ring BR ── */}
      <div style={{
        position: 'absolute', borderRadius: '50%',
        border: `1.5px solid ${wine}18`,
        width: 160, height: 160, bottom: 60, right: 80,
        pointerEvents: 'none',
      }} />

      {/* ── Spinning dashed ring ── */}
      <svg width="100" height="100" style={{ position: 'absolute', top: 36, right: 56, opacity: 0.2, animation: 'spinSlow 22s linear infinite' }} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke={wine} strokeWidth="1.5" strokeDasharray="6 5"/>
      </svg>

      {/* ── Red filled dot accents ── */}
      <div style={{
        position: 'absolute', borderRadius: '50%',
        background: wine, width: 10, height: 10,
        top: 130, left: 100, opacity: 0.5,
        animation: 'floatY 5s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', borderRadius: '50%',
        background: wine, width: 6, height: 6,
        bottom: 130, right: 140, opacity: 0.35,
        animation: 'floatY 4s ease-in-out infinite 1.5s',
        pointerEvents: 'none',
      }} />

      {/* ── Decorative ✦ symbols ── */}
      <div style={{
        position: 'absolute', color: wine, fontSize: 20, opacity: 0.4,
        top: 90, right: '42%', animation: 'floatY 4s ease-in-out infinite 0.5s',
        pointerEvents: 'none',
      }}>✦</div>
      <div style={{
        position: 'absolute', color: wine, fontSize: 14, opacity: 0.3,
        bottom: 100, left: '38%', animation: 'floatY 5s ease-in-out infinite 2s',
        pointerEvents: 'none',
      }}>◆</div>

      {/* ── Red corner bracket TL ── */}
      <svg width="48" height="48" style={{ position: 'absolute', top: 48, left: 48, opacity: 0.35 }} viewBox="0 0 48 48">
        <path d="M4 44 V4 H44" fill="none" stroke={wine} strokeWidth="2" strokeLinecap="round"/>
      </svg>

      {/* ── Red corner bracket BR ── */}
      <svg width="48" height="48" style={{ position: 'absolute', bottom: 48, right: 48, opacity: 0.35 }} viewBox="0 0 48 48">
        <path d="M44 4 V44 H4" fill="none" stroke={wine} strokeWidth="2" strokeLinecap="round"/>
      </svg>

      {/* ────────────────── CONTENT ────────────────── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Section label */}
        <RevealBlock dir="up" delay={0}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 56 }}>
            <span style={{
              fontSize: 11, letterSpacing: '0.22em', color: wine,
              textTransform: 'uppercase', fontWeight: 500, whiteSpace: 'nowrap',
            }}>
              03 — Tools & Tech
            </span>
            <div style={{ flex: 1, height: 1, background: '#242424' }} />
          </div>
        </RevealBlock>

        {/* Hanya Judul Utama (Tanpa kolom kanan) */}
        <div style={{ marginBottom: 64 }}>
          <RevealBlock dir="left" delay={0.06}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(34px, 3.8vw, 52px)',
              fontWeight: 700, color: '#f0ece6',
              lineHeight: 1.1, margin: 0,
            }}>
              Tools that power my{' '}
              <em style={{ color: wine }}>craft.</em>
            </h2>
          </RevealBlock>
        </div>

        {/* ── Design Row ── */}
        <RevealBlock dir="up" delay={0.18}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{
                padding: '4px 12px', borderRadius: 99,
                background: wineFaint,
                border: `1px solid ${wine}40`,
                fontSize: 10, letterSpacing: '0.18em',
                textTransform: 'uppercase', fontWeight: 600, color: wine,
                whiteSpace: 'nowrap',
              }}>
                🎨 Design & Prototyping
              </div>
              <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, #2a2a2a, transparent)' }} />
            </div>
            <MarqueeRow items={designTools} />
          </div>
        </RevealBlock>

        {/* ── Red divider ── */}
        <RevealBlock dir="up" delay={0.24}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '0 0 40px' }}>
            <div style={{ width: 24, height: 1, background: wine }} />
            <div style={{ flex: 1, height: 1, background: '#1c1c1c' }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: wine, opacity: 0.6 }} />
            <div style={{ flex: 1, height: 1, background: '#1c1c1c' }} />
            <div style={{ width: 24, height: 1, background: wine }} />
          </div>
        </RevealBlock>

        {/* ── Dev Row ── */}
        <RevealBlock dir="up" delay={0.30}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{
                padding: '4px 12px', borderRadius: 99,
                background: wineFaint,
                border: `1px solid ${wine}40`,
                fontSize: 10, letterSpacing: '0.18em',
                textTransform: 'uppercase', fontWeight: 600, color: wine,
                whiteSpace: 'nowrap',
              }}>
                💻 Programming & Development
              </div>
              <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, #2a2a2a, transparent)' }} />
            </div>
            <MarqueeRow items={devTools} reverse />
          </div>
        </RevealBlock>

        {/* ── Bottom quote ── */}

        <RevealBlock dir="up" delay={0.36}>

          <div style={{

            marginTop: 64,

            borderLeft: `3px solid ${wine}`,

            paddingLeft: 20,

            fontStyle: 'italic',

            color: '#3a3a3a',

            fontSize: 14,

            lineHeight: 1.8,

          }}>

            "The best tool is the one that disappears — leaving only the idea."

          </div>

        </RevealBlock>

      </div>

      {/* ── Red accent bar bottom ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent 0%, ${wine}60 50%, transparent 100%)`,
      }} />
    </section>
  )
}
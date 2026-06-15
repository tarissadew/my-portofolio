import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import fotoProfil2 from '../assets/fotpor2.jpeg'

const wine = '#721c24'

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
      { threshold: 0.12 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return [ref, visible] as const
}

interface RevealBlockProps {
  children: ReactNode;
  dir?: 'up' | 'left' | 'right' | 'down';
  delay?: number;
}

const RevealBlock = ({ children, dir = 'up', delay = 0 }: RevealBlockProps) => {
  const [ref, visible] = useScrollReveal()
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translate(0,0)'
        : dir === 'up' ? 'translateY(36px)'
          : dir === 'left' ? 'translateX(-36px)'
            : 'translateX(36px)',
      transition: `opacity 0.72s ease ${delay}s, transform 0.72s ease ${delay}s`,
    }}>
      {children}
    </div>
  )
}

const education = [
  {
    years: '2024 – Sekarang',
    place: 'Politeknik Elektronika Negeri Surabaya',
    major: 'Teknik Informatika',
    active: true,
  },
  {
    years: '2021 – 2024',
    place: 'SMA Muhammadiyah 2 Surabaya',
    major: 'Ilmu Pengetahuan Alam',
    active: false,
  },
]

export default function About() {
  return (
    <section
      id="about"
      style={{
        background: '#f5f2ee',
        padding: '100px 48px 100px',
        fontFamily: "'DM Sans', sans-serif",
        overflowX: 'hidden',
        position: 'relative',
      }}
    >
      <style>{`
        /* ── decorative shapes ── */
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes dash {
          to { stroke-dashoffset: -40; }
        }

        .deco-ring {
          position: absolute;
          border-radius: 50%;
          border: 2px solid ${wine}30;
          pointer-events: none;
        }
        .deco-dot {
          position: absolute;
          border-radius: 50%;
          background: ${wine};
          pointer-events: none;
        }
        .deco-cross {
          position: absolute;
          color: ${wine};
          font-size: 22px;
          pointer-events: none;
          animation: floatY 4s ease-in-out infinite;
          opacity: 0.55;
        }

        /* ── timeline ── */
        .edu-wrap {
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .edu-entry {
          position: relative;
          padding-left: 44px;
          padding-bottom: 36px;
        }
        .edu-entry:last-child { padding-bottom: 0; }

        /* vertical connecting line */
        .edu-entry:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 10px;
          top: 22px;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, ${wine}80, ${wine}18);
        }

        /* dot */
        .edu-dot {
          position: absolute;
          left: 0; top: 4px;
          width: 22px; height: 22px;
          border-radius: 50%;
          background: ${wine};
          display: flex; align-items: center; justify-content: center;
          z-index: 2;
        }
        .edu-dot::after {
          content: '';
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #f5f2ee;
        }
        .edu-dot.active::before {
          content: '';
          position: absolute;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: ${wine}20;
          animation: pulseDot 2.2s ease-in-out infinite;
        }

        /* ── photo ── */
        .photo-slot {
          border-radius: 20px;
          overflow: hidden;
          background: linear-gradient(145deg, #e8e0da, #d0c5bc);
          display: flex; align-items: center; justify-content: center;
          flex-direction: column; gap: 8px;
          color: #aaa; font-size: 13px; font-style: italic;
          box-shadow: 0 8px 32px rgba(114,28,36,0.12);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
          cursor: default;
        }
        .photo-slot:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 18px 48px rgba(114,28,36,0.20);
        }

        /* ── chips ── */
        .about-chip {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 6px 14px; border-radius: 60px;
          border: 1px solid #e0dbd6; background: #fff;
          font-size: 12px; font-weight: 500; color: #555;
          transition: all 0.2s; cursor: default;
        }
        .about-chip:hover { border-color: ${wine}; color: ${wine}; }

        .highlight-quote {
          border-left: 3px solid ${wine};
          padding-left: 20px;
          font-style: italic;
          color: #777;
          font-size: 15px;
          line-height: 1.8;
        }

        /* ── right card wrapper ── */
        .right-card {
          background: #fff;
          border-radius: 28px;
          padding: 32px 36px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.06);
          position: relative;
          overflow: hidden;
        }
        .right-card::before {
          content: '';
          position: absolute;
          top: -40px; right: -40px;
          width: 120px; height: 120px;
          border-radius: 50%;
          background: ${wine}0d;
        }
      `}</style>

      {/* ────── DECORATIVE SHAPES (background) ────── */}
      {/* large faint ring top-left */}
      <div className="deco-ring" style={{ width: 220, height: 220, top: -60, left: -80, animationDelay: '0s' }} />
      {/* medium ring bottom-right */}
      <div className="deco-ring" style={{ width: 140, height: 140, bottom: 60, right: 40 }} />
      {/* tiny filled dot accent */}
      <div className="deco-dot" style={{ width: 10, height: 10, top: 120, left: 90, opacity: 0.5, animation: 'floatY 5s ease-in-out infinite' }} />
      <div className="deco-dot" style={{ width: 6, height: 6, bottom: 120, right: 120, opacity: 0.4, animation: 'floatY 4s ease-in-out infinite 1s' }} />
      {/* cross / ✦ symbols */}
      <div className="deco-cross" style={{ top: 80, right: '42%', animationDelay: '0.5s' }}>✦</div>
      <div className="deco-cross" style={{ bottom: 80, left: '36%', animationDelay: '2s', fontSize: 14 }}>◆</div>

      {/* spinning dashed ring — SVG */}
      <svg width="90" height="90" style={{ position: 'absolute', top: 40, right: 52, opacity: 0.25, animation: 'spinSlow 18s linear infinite' }} viewBox="0 0 90 90">
        <circle cx="45" cy="45" r="40" fill="none" stroke={wine} strokeWidth="1.5" strokeDasharray="6 5" />
      </svg>

      {/* ────── Section label ────── */}
      <RevealBlock dir="up" delay={0}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 56, maxWidth: 1304, margin: '0 auto 56px' }}>
          <span style={{ fontSize: 12, letterSpacing: '0.2em', color: wine, textTransform: 'uppercase', fontWeight: 500 }}>
            02 — About Me
          </span>
          <div style={{ flex: 1, height: 1, background: '#e0dbd6' }} />
        </div>
      </RevealBlock>

      {/* ────── Main grid ────── */}
      <div style={{
        maxWidth: 1304,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 420px',
        gap: 64,
        alignItems: 'start',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* ── LEFT — Bio ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <RevealBlock dir="left" delay={0.05}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(36px, 3.8vw, 54px)',
              fontWeight: 700,
              lineHeight: 1.1,
              color: '#1a1a1a',
            }}>
              Designer who<br />speaks fluent<br />
              <em style={{ color: wine }}>code.</em>
            </h2>
          </RevealBlock>

          <RevealBlock dir="left" delay={0.14}>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: '#555', maxWidth: 500 }}>
              Halo! Saya <strong style={{ color: '#1a1a1a' }}>Tarissa Dewi Arimbi</strong>, mahasiswa aktif
              Teknik Informatika di <strong style={{ color: '#1a1a1a' }}>Politeknik Elektronika Negeri Surabaya (PENS)</strong>.
              Saya punya ketertarikan dan pengalaman mendalam di bidang{' '}
              <strong style={{ color: wine }}>UI/UX Design</strong> — mulai dari riset pengguna,
              wireframing, hingga prototipe interaktif di Figma.
            </p>
          </RevealBlock>

          <RevealBlock dir="left" delay={0.22}>
            <div className="highlight-quote">
              "I design with empathy and build with logic — bridging the gap between
              beautiful interfaces and real-world functionality."
            </div>
          </RevealBlock>

          <RevealBlock dir="left" delay={0.30}>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: '#555', maxWidth: 500 }}>
              Di sisi teknis, saya memahami dasar-dasar <strong style={{ color: '#1a1a1a' }}>HTML, CSS, dan JavaScript</strong>,
              serta mampu mengimplementasikan desain ke dalam kode frontend menggunakan React.
              Pengalaman saya mencakup berbagai proyek kuliah serta tim <strong style={{ color: '#1a1a1a' }}>PDBL</strong>,
              di mana saya memegang peran penuh sebagai <strong style={{ color: wine }}>UI/UX Designer</strong> —
              bertanggung jawab atas keseluruhan visual, alur pengguna, dan konsistensi design system.
            </p>
          </RevealBlock>

          <RevealBlock dir="left" delay={0.38}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Figma', 'Prototyping', 'User Research', 'React', 'HTML/CSS', 'Design System', 'PDBL Team'].map(c => (
                <span key={c} className="about-chip">{c}</span>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* ── RIGHT — Photo + Education card ── */}
        <RevealBlock dir="right" delay={0.1}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 56, paddingTop: 10 }}>

            {/* ── Single Photo with Red Shape Behind ── */}
            <div style={{ position: 'relative', width: '90%' }}>

              {/* Shape Merah Abstrak */}
              <div style={{
                position: 'absolute',
                top: -16, right: -24, width: '100%', height: '110%',
                background: wine,
                borderRadius: '3rem 1rem 4rem 2rem',
                zIndex: 0,
                transform: 'rotate(3deg)',
                boxShadow: '0 12px 30px rgba(114,28,36,0.15)'
              }} />

              {/* Kotak Foto Utama */}
              <div
                className="photo-slot"
                style={{
                  height: 240,
                  position: 'relative',
                  zIndex: 1,
                  border: '6px solid #f5f2ee'
                }}
              >
                <img
                  src={fotoProfil2}
                  alt="Foto Tarissa"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* ── Education Section ── */}
            <div style={{ paddingLeft: 8 }}>
              {/* Heading */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                <div style={{ width: 4, height: 28, borderRadius: 99, background: wine }} />
                <h3 style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: 24, fontWeight: 700, color: '#1a1a1a',
                }}>Education</h3>
              </div>

              {/* Timeline */}
              <div className="edu-wrap">
                {education.map((e, i) => (
                  <div key={i} className="edu-entry">
                    <div className={`edu-dot${e.active ? ' active' : ''}`} />

                    <p style={{
                      fontFamily: '"Playfair Display", serif',
                      fontSize: 16, fontWeight: 600,
                      color: wine, marginBottom: 4,
                    }}>{e.years}</p>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#1a1a1a', marginBottom: 2, lineHeight: 1.4 }}>
                      {e.place}
                    </p>
                    <p style={{ fontSize: 13, color: '#999' }}>{e.major}</p>
                    {e.active && (
                      <span style={{
                        display: 'inline-block', marginTop: 8,
                        padding: '3px 10px', borderRadius: 99,
                        background: `${wine}15`, color: wine,
                        fontSize: 11, fontWeight: 600, letterSpacing: '0.05em',
                      }}>● Aktif</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </RevealBlock>
      </div>
    </section>
  )
}
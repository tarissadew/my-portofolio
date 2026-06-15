import { useEffect, useState } from 'react'
import About from './components/About'
import Tools from './components/Tools'
import Projects from './components/Projects'
import Contact from './components/Contact'
import fotoProfil from './assets/fotpor1.jpeg'

const wine = '#721c24'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5f2ee',
        fontFamily: "'Playfair Display', Georgia, serif",
        overflowX: 'hidden',
        color: '#1a1a1a',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .fade-up {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.75s ease, transform 0.75s ease;
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .fade-right {
          opacity: 0;
          transform: translateX(-32px);
          transition: opacity 0.75s ease, transform 0.75s ease;
        }
        .fade-right.visible {
          opacity: 1;
          transform: translateX(0);
        }
        .fade-left {
          opacity: 0;
          transform: translateX(32px);
          transition: opacity 0.75s ease, transform 0.75s ease;
        }
        .fade-left.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .d1 { transition-delay: 0.05s !important; }
        .d2 { transition-delay: 0.18s !important; }
        .d3 { transition-delay: 0.32s !important; }
        .d4 { transition-delay: 0.48s !important; }
        .d5 { transition-delay: 0.62s !important; }
        .d6 { transition-delay: 0.78s !important; }

        .hero-photo {
          position: relative;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          overflow: hidden;
          border: 6px solid #fff;
          box-shadow: 0 20px 60px rgba(114,28,36,0.18), 0 4px 16px rgba(0,0,0,0.10);
          flex-shrink: 0;
          transition: box-shadow 0.3s ease;
        }
        .hero-photo:hover {
          box-shadow: 0 28px 80px rgba(114,28,36,0.26), 0 8px 24px rgba(0,0,0,0.14);
        }

        .stat-box {
          background: #fff;
          border-radius: 20px;
          padding: 18px 28px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.07);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .stat-box:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
        }

        .pill-card {
          background: #fff;
          border-radius: 60px;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }

        .wine-badge {
          background: ${wine};
          color: #fff;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-family: 'DM Sans', sans-serif;
          flex-shrink: 0;
          transition: background 0.2s;
          cursor: pointer;
        }
        .wine-badge:hover { background: #5a1520; }

        .nav-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #444;
          text-decoration: none;
          transition: color 0.2s;
        }
        .nav-link:hover, .nav-link.active { color: ${wine}; }
        .nav-link.active { border-bottom: 1.5px solid ${wine}; padding-bottom: 2px; }

        .floating-tag {
          position: absolute;
          background: #fff;
          border-radius: 14px;
          padding: 10px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 500;
          box-shadow: 0 6px 24px rgba(0,0,0,0.10);
          white-space: nowrap;
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .scroll-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          color: #999;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, #999, transparent);
          animation: scrollPulse 1.8s ease-in-out infinite;
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(0.6); transform-origin: top; }
        }

        .marquee-track {
          display: flex;
          gap: 48px;
          animation: marquee 20s linear infinite;
          white-space: nowrap;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .project-card {
          background: #fff;
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }
        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.12);
        }
      `}</style>

      {/* ──────────────── NAVBAR ──────────────── */}
      <nav style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '24px 48px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        zIndex: 50,
      }}>
        <div className={`fade-up d1 ${loaded ? 'visible' : ''}`}>
          <span style={{ fontFamily: '"Playfair Display", serif', fontSize: 24, fontWeight: 700, color: wine, letterSpacing: '0.12em' }}>
            TDA<span style={{ color: '#1a1a1a' }}>.</span>
          </span>
        </div>

        <div className={`fade-up d2 ${loaded ? 'visible' : ''}`} style={{ display: 'flex', gap: 36 }}>
          {['Home', 'About', 'Tools', 'Projects'].map((item, i) => (
            <a key={item} href={`#${item === 'Home' ? '' : item.toLowerCase()}`}
              className={`nav-link${i === 0 ? ' active' : ''}`}>{item}</a>
          ))}
        </div>

        <div className={`fade-up d3 ${loaded ? 'visible' : ''}`} style={{ display: 'flex', gap: 12 }}>
          <a href="#contact" style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
            padding: '10px 22px', borderRadius: 60, background: wine,
            color: '#fff', textDecoration: 'none', transition: 'background 0.2s',
          }}
            onMouseEnter={e => (e.target as HTMLElement).style.background = '#5a1520'}
            onMouseLeave={e => (e.target as HTMLElement).style.background = wine}>
            Get In Touch
          </a>
        </div>
      </nav>

      {/* ──────────────── HERO ──────────────── */}
      <main style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '32px 48px 80px',
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        gap: 40,
        alignItems: 'center',
        minHeight: '82vh',
      }}>

        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div className={`fade-right d2 ${loaded ? 'visible' : ''}`} style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div className="wine-badge" style={{ marginTop: 8 }}>↗</div>
            <h1 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(44px, 5vw, 65px)',
              fontWeight: 700,
              lineHeight: 1.05,
              color: '#1a1a1a',
            }}>
              Tarissa Dewi<br />Arimbi
            </h1>
          </div>

          {/* Stats row */}
          <div className={`fade-right d4 ${loaded ? 'visible' : ''}`} style={{ display: 'flex', gap: 16, marginLeft: 52 }}>
            <div className="stat-box">
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 24, fontWeight: 600, color: wine }}>10+</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#888', marginTop: 2 }}>Projects</p>
            </div>
            <div className="stat-box">
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 24, fontWeight: 600, color: wine }}>2yr</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#888', marginTop: 2 }}>Experience</p>
            </div>
          </div>

          {/* PENS */}
          <div className={`fade-right d5 ${loaded ? 'visible' : ''}`} style={{ marginLeft: 52 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
              <span style={{ fontFamily: '"Playfair Display", serif', fontSize: 22, fontWeight: 600 }}>PENS</span>
              <div style={{ width: 48, height: 1, background: '#ccc' }} />
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#777', lineHeight: 1.7, maxWidth: 220 }}>
              Informatics Engineering Student at Politeknik Elektronika Negeri Surabaya.
            </p>
          </div>
        </div>

        {/* CENTER — PHOTO */}
        <div className={`fade-up d3 ${loaded ? 'visible' : ''}`} style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

          {/* Decorative ring */}
          <div style={{
            position: 'absolute',
            width: 380, height: 380,
            borderRadius: '50%',
            border: `2px dashed ${wine}40`,
            animation: 'float 6s ease-in-out infinite',
          }} />

          <div className="hero-photo">
            {/* Placeholder gradient — replace with <img> */}
            <div style={{
              width: '100%', height: '100%',
              background: `linear-gradient(145deg, #e8e0da 0%, #d4c8c0 60%, ${wine}22 100%)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#999', fontStyle: 'italic' }}>
                  <img
                    src={fotoProfil}
                    alt="Foto Tarissa 1"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </p>
              </div>
            </div>
          </div>

          {/* Floating tag — top right */}
          <div className="floating-tag" style={{ top: 20, right: -20, animationDelay: '0s', color: wine }}>
            ✦ UI/UX Designer
          </div>

          {/* Floating tag — bottom left */}
          <div className="floating-tag" style={{ bottom: 30, left: -10, animationDelay: '2s', color: '#555' }}>
            ⚡ Front-End Dev
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'flex-start', paddingLeft: 40 }}>

          {/* About snippet */}
          <div className={`fade-left d2 ${loaded ? 'visible' : ''}`} style={{
            background: '#fff', borderRadius: 20, padding: '20px 24px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)', maxWidth: 280,
          }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#666', lineHeight: 1.8 }}>
              I have a deep interest in{' '}
              <strong style={{ color: '#1a1a1a', fontWeight: 600 }}>UI/UX Design</strong> and Front End Development, with a passion for
              creating intuitive and functional digital experiences from wireframes to deployment.
            </p>
          </div>

          {/* Big tagline */}
          <div className={`fade-left d3 ${loaded ? 'visible' : ''}`}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(38px, 4.2vw, 60px)',
              fontWeight: 700,
              lineHeight: 1.1,
              color: '#1a1a1a',
            }}>
              Welcome to<br />My Creative<br />Space.
            </h2>
            <div className="wine-badge" style={{ marginTop: 16, cursor: 'pointer' }}>↗</div>
          </div>

          {/* Skills chips */}
          <div className={`fade-left d4 ${loaded ? 'visible' : ''}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Figma', 'React', 'Node.js', 'UI/UX'].map(skill => (
              <span key={skill} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12, fontWeight: 500, padding: '6px 14px',
                borderRadius: 60, background: '#fff',
                border: `1px solid #e0dbd6`, color: '#555',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                transition: 'all 0.2s', cursor: 'default',
              }}
                onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = wine; (e.target as HTMLElement).style.color = wine }}
                onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = '#e0dbd6'; (e.target as HTMLElement).style.color = '#555' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* ──────────────── MARQUEE DIVIDER ──────────────── */}
      <div style={{ overflow: 'hidden', borderTop: '1px solid #e8e4e0', borderBottom: '1px solid #e8e4e0', padding: '14px 0', marginBottom: 0 }}>
        <div style={{ display: 'flex', gap: 0 }}>
          <div className="marquee-track">
            {['UI/UX Design', '✦', 'Frontend Dev', '✦', 'User Research', '✦', 'Wireframing', '✦', 'React', '✦', 'Figma', '✦',
              'UI/UX Design', '✦', 'Frontend Dev', '✦', 'User Research', '✦', 'Wireframing', '✦', 'React', '✦', 'Figma', '✦'].map((t, i) => (
                <span key={i} style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
                  color: t === '✦' ? wine : '#888', letterSpacing: '0.05em',
                }}>{t}</span>
              ))}
          </div>
        </div>
      </div>

      {/* ================= SECTIONS ================= */}
      <About />
      <Tools />
      <Projects />
      <Contact />
    </div>
  )
}
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const wine = '#721c24'
const dark = '#141414'
const darkCard = '#1e1e1e'
const darkCard2 = '#252525'

/* ─── 1. Custom Hook ─── */
const useScrollReveal = (threshold = 0.12) => {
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
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  
  return [ref, visible] as const
}

/* ─── 2. Component Reveal ─── */
interface RevealProps {
  children: ReactNode
  dir?: 'up' | 'left' | 'right'
  delay?: number
}

const Reveal = ({ children, dir = 'up', delay = 0 }: RevealProps) => {
  const [ref, visible] = useScrollReveal()
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translate(0,0)'
        : dir === 'up' ? 'translateY(40px)'
        : dir === 'left' ? 'translateX(-40px)'
        : 'translateX(40px)',
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  )
}

/* ─── 3. Data Project ─── */
type ProjectCategory = 'UI/UX' | 'Fullstack' | 'Frontend'

interface ProjectData {
  id: number
  title: string
  type: ProjectCategory
  tag: string
  desc: string
  situation: string
  task: string
  action: string
  result: string
  links: { github?: string; figma?: string }
  color: string
  icon: string
}

const projects: ProjectData[] = [
    {
    id: 1,
    title: 'RoomEase',
    type: 'UI/UX',
    tag: 'PDBL Team',
    desc: 'Platform reservasi ruang meeting, kalender ketersediaan, check-in otomatis, dan laporan utilisasi ruangan.',
    situation: 'Sebuah institusi membutuhkan solusi digital untuk masalah booking ruangan tanpa sistem konflik jadwal, ruangan kosong tapi status booked, dan karyawan berkeliling mencari ruang kosong.',
    task: 'Merancang pengalaman pengguna end-to-end — dari user research, information architecture, hingga prototipe interaktif yang siap diuji coba.',
    action: 'Melakukan wawancara dengan 12 pengguna potensial, membuat user persona, user flow, wireframe lo-fi ke hi-fi, dan design system konsisten menggunakan Figma.',
    result: 'Prototipe yang divalidasi pengguna dengan tingkat kepuasan 87%, alur peminjaman terpangkas dari 7 langkah menjadi 3 langkah.',
    links: { figma: 'https://www.figma.com/proto/sqcZBncIEtFzPqfEyVdkls/RoomEase-FIX?t=ENShQyj0dhyBISXy-1' },
    color: '#b5341e',
    icon: '🏫',
  },
  {
    id: 2,
    title: 'SakuMasak',
    type: 'UI/UX',
    tag: 'Personal Project',
    desc: 'Aplikasi menemukan resep sesuai isi kulkas.',
    situation: 'Banyak orang kesulitan memutuskan masak apa dari bahan yang tersedia di kulkas, sehingga bahan makanan sering terbuang sia-sia.',
    task: 'Mendesain aplikasi mobile yang memungkinkan pengguna menginput bahan yang dimiliki dan mendapatkan rekomendasi resep yang relevan.',
    action: 'Riset kompetitor, membuat card sorting, menyusun arsitektur informasi, lalu membangun UI sistem rekomendasi berbasis bahan dengan visual yang hangat dan appetizing.',
    result: 'Desain high-fidelity lengkap dengan 20+ screen, komponen reusable, dan prototipe interaktif yang mendapat feedback positif dari sesi usability testing.',
    links: { figma: 'https://www.figma.com/proto/2O66nRTMlmGx6ebdQSPddx/SakuMasak?node-id=0-1&t=TTjraEJdD83zS79l-1' },
    color: '#e07b1a',
    icon: '🍳',
  },
  {
    id: 3,
    title: 'NapiStore',
    type: 'UI/UX',
    tag: 'College Project',
    desc: 'Website jual beli laptop bekas.',
    situation: 'Mahasiswa sering kesulitan mencari laptop bekas berkualitas dengan harga terjangkau melalui platform yang terpercaya dan mudah digunakan.',
    task: 'Mendesain platform e-commerce khusus laptop bekas yang memberikan rasa aman, mudah dinavigasi, dan mendorong kepercayaan pembeli.',
    action: 'Menerapkan prinsip trust-building design — badge verifikasi, sistem review, filter canggih — dengan UI yang bersih dan modern menggunakan Figma.',
    result: 'Prototipe e-commerce lengkap dengan 30+ screen, sistem filter multi-layer, dan halaman detail produk dengan spesifikasi terstruktur.',
    links: { figma: 'https://www.figma.com/proto/hAU4heluJnw6f6B9AeEhpq/NapiStore-Web?t=ENShQyj0dhyBISXy-1' },
    color: '#1a6eb5',
    icon: '💻',
  },
  {
    id: 4,
    title: 'DiPENS',
    type: 'UI/UX',
    tag: 'College Project',
    desc: 'Website mengikuti event kampus PENS.',
    situation: 'Mahasiswa PENS kesulitan menemukan dan mendaftar event kampus karena informasi tersebar di berbagai platform yang tidak terpusat.',
    task: 'Mendesain portal event terpusat yang memudahkan mahasiswa menemukan, mendaftar, dan melacak event kampus dalam satu platform.',
    action: 'Melakukan desk research, membuat user journey map, merancang sistem notifikasi dan kategori event, serta UI yang mencerminkan identitas PENS.',
    result: 'Desain portal event yang komprehensif, mencakup dashboard pengguna, sistem pendaftaran 2 langkah, dan halaman riwayat keikutsertaan.',
    links: { figma: '#' },
    color: '#197a4f',
    icon: '🎓',
  },
  {
    id: 5,
    title: 'PinRu',
    type: 'Fullstack',
    tag: 'College Project',
    desc: 'Website peminjaman ruangan kampus.',
    situation: 'Pengelolaan peminjaman ruangan kampus masih dilakukan manual, menyebabkan double booking dan sulitnya memantau ketersediaan ruangan secara real-time.',
    task: 'Membangun aplikasi web fullstack dengan sistem manajemen ruangan, kalender booking real-time, dan panel admin untuk pengelola kampus.',
    action: 'Mengembangkan frontend dengan React, backend dengan Node.js/Express, database MySQL, serta mengimplementasikan autentikasi JWT dan logika konflik jadwal.',
    result: 'Sistem berjalan dengan fitur booking, approval admin, notifikasi email, dan dashboard statistik penggunaan ruangan.',
    links: { github: 'https://github.com/tarissadew/2026-PinRu-frontend'},
    color: '#5b2db5',
    icon: '📅',
  },
  {
    id: 6,
    title: 'App-Pegawai',
    type: 'Fullstack',
    tag: 'College Project',
    desc: 'Website manajemen data pegawai.',
    situation: 'Data pegawai masih dikelola via spreadsheet manual sehingga rawan error, duplikasi data, dan sulit diakses multi-user secara bersamaan.',
    task: 'Membangun sistem informasi pegawai berbasis web dengan fitur CRUD lengkap, manajemen jabatan, dan laporan yang bisa diekspor.',
    action: 'Mengimplementasikan arsitektur MVC dengan Laravel (backend), Vue.js (frontend), autentikasi berbasis role (admin/HR/karyawan), dan fitur export PDF/Excel.',
    result: 'Aplikasi HRIS sederhana yang fungsional dengan 5 modul utama — data pegawai, absensi, jabatan, laporan, dan manajemen akun.',
    links: { github: 'https://github.com/tarissadew/app-pegawai' },
    color: '#b51a6e',
    icon: '👥',
  },
  {
    id: 7,
    title: 'QuizzyLand',
    type: 'Frontend',
    tag: 'College Project',
    desc: 'Website quiz online interaktif.',
    situation: 'Platform belajar yang ada terasa kaku dan tidak engaging, membuat pengguna cepat bosan dan tidak konsisten dalam belajar.',
    task: 'Membangun antarmuka quiz online yang menyenangkan, responsif, dan memberikan feedback instan untuk meningkatkan engagement belajar.',
    action: 'Mengembangkan UI dengan React dan animasi Framer Motion, timer soal, sistem skor live, kategori quiz, dan halaman hasil dengan breakdown per topik.',
    result: 'Aplikasi quiz dengan 5 kategori, sistem leaderboard lokal, animasi feedback yang engaging, dan waktu loading di bawah 1.5 detik.',
    links: { github: '#' },
    color: '#b5941a',
    icon: '🎮',
  },
]

const typeConfig: Record<ProjectCategory, { label: string; bg: string; color: string; border: string }> = {
  'UI/UX': { label: 'UI/UX Design', bg: `${wine}22`, color: wine, border: `${wine}40` },
  'Fullstack': { label: 'Full-Stack Dev', bg: '#5b2db522', color: '#9b6df5', border: '#5b2db540' },
  'Frontend': { label: 'Frontend Dev', bg: '#1a6eb522', color: '#5aabf5', border: '#1a6eb540' },
}

/* ─── 4. Interface StarStep ─── */
interface StarStepProps {
  label: string; letter: string; content: string; visible: boolean; delay: number
}

function StarStep({ label, letter, content, visible, delay }: StarStepProps) {
  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(16px)',
      transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
      display: 'flex', gap: 14, alignItems: 'flex-start',
    }}>
      <div style={{
        flexShrink: 0, width: 28, height: 28, borderRadius: 8,
        background: wine, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 13, color: '#fff',
      }}>{letter}</div>
      <div>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#666', marginBottom: 4, textTransform: 'uppercase' }}>{label}</p>
        <p style={{ fontSize: 14, color: '#ccc', lineHeight: 1.7, maxWidth: 800 }}>{content}</p>
      </div>
    </div>
  )
}

/* ─── 5. Interface ProjectCard ─── */
interface ProjectCardProps {
  project: ProjectData; index: number
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  const [starVisible, setStarVisible] = useState(false)
  const [ref, visible] = useScrollReveal(0.08)
  const cfg = typeConfig[project.type]

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => setStarVisible(true), 80)
      return () => clearTimeout(t)
    } else {
      setStarVisible(false)
    }
  }, [open])

  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(48px)',
      transition: `opacity 0.65s ease ${index * 0.08}s, transform 0.65s ease ${index * 0.08}s`,
    }}>
      <div
        style={{
          background: open ? darkCard2 : darkCard,
          border: `1px solid ${open ? wine + '50' : '#2a2a2a'}`,
          borderRadius: 24,
          overflow: 'hidden',
          transition: 'border-color 0.3s, background 0.3s, box-shadow 0.3s',
          boxShadow: open ? `0 12px 48px ${wine}22` : '0 2px 12px rgba(0,0,0,0.3)',
          cursor: 'pointer',
        }}
      >
        <div
          onClick={() => setOpen(v => !v)}
          style={{ padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 24 }}
        >
          <div style={{
            width: 56, height: 56, borderRadius: 16, flexShrink: 0,
            background: project.color + '22',
            border: `1.5px solid ${project.color}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26,
            transition: 'transform 0.3s',
            transform: open ? 'scale(1.08)' : 'scale(1)',
          }}>{project.icon}</div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6, flexWrap: 'wrap' }}>
              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: 22, fontWeight: 700, color: '#f0ece8', margin: 0,
              }}>{project.title}</h3>
              <span style={{
                padding: '4px 12px', borderRadius: 99, fontSize: 11, fontWeight: 600,
                background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
                letterSpacing: '0.04em',
              }}>{cfg.label}</span>
              <span style={{
                padding: '4px 12px', borderRadius: 99, fontSize: 11, fontWeight: 500,
                background: '#ffffff0a', color: '#888', border: '1px solid #333',
              }}>{project.tag}</span>
            </div>
            <p style={{ fontSize: 14, color: '#777', margin: 0 }}>{project.desc}</p>
          </div>

          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: open ? wine : '#2a2a2a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, transition: 'background 0.3s, transform 0.35s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            fontSize: 16, color: '#fff',
          }}>▾</div>
        </div>

        <div style={{
          maxHeight: open ? 800 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.55s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <div style={{ padding: '0 40px 36px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ height: 1, background: '#2e2e2e', marginBottom: 8 }} />
            <StarStep letter="S" label="Situation" content={project.situation} visible={starVisible} delay={0.05} />
            <StarStep letter="T" label="Task" content={project.task} visible={starVisible} delay={0.13} />
            <StarStep letter="A" label="Action" content={project.action} visible={starVisible} delay={0.21} />
            <StarStep letter="R" label="Result" content={project.result} visible={starVisible} delay={0.29} />

            <div style={{
              display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12,
              opacity: starVisible ? 1 : 0,
              transform: starVisible ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 0.5s ease 0.36s, transform 0.5s ease 0.36s',
            }}>
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 24px', borderRadius: 99,
                    background: '#fff', color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
                    textDecoration: 'none', transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.5)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.3)' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  GitHub
                </a>
              )}
              {project.links.figma && (
                <a href={project.links.figma} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 24px', borderRadius: 99,
                    background: wine, color: '#fff', fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
                    textDecoration: 'none', transition: 'transform 0.2s, background 0.2s, box-shadow 0.2s', boxShadow: `0 2px 12px ${wine}44`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = '#5a1520'; e.currentTarget.style.boxShadow = `0 6px 24px ${wine}66` }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = wine; e.currentTarget.style.boxShadow = `0 2px 12px ${wine}44` }}>
                  <svg width="14" height="14" viewBox="0 0 38 57" fill="currentColor"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z"/><path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>
                  Figma
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const filters: ('All' | ProjectCategory)[] = ['All', 'UI/UX', 'Fullstack', 'Frontend']

export default function Projects() {
  const [active, setActive] = useState<'All' | ProjectCategory>('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.type === active)

  return (
    <section
      id="projects"
      style={{
        background: dark,
        padding: '100px 48px 100px',
        fontFamily: "'DM Sans', sans-serif",
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      <style>{`
        @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes glowPulse {
          0%,100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        .filter-btn {
          padding: 8px 24px; border-radius: 99px;
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600;
          border: 1px solid #2e2e2e; cursor: pointer;
          transition: all 0.22s;
        }
        .filter-btn:hover { border-color: ${wine}; color: ${wine}; }
        .filter-btn.active-filter {
          background: ${wine}; color: #fff; border-color: ${wine};
        }
      `}</style>

      {/* ── Red accent bar top ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent 0%, ${wine}60 50%, transparent 100%)`,
      }} />

      {/* ── Decorative bg elements ── */}
      <div style={{
        position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%',
        background: `radial-gradient(circle, ${wine}18 0%, transparent 70%)`,
        animation: 'glowPulse 6s ease-in-out infinite', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: 40, left: -60, width: 300, height: 300, borderRadius: '50%',
        background: `radial-gradient(circle, ${wine}10 0%, transparent 70%)`,
        animation: 'glowPulse 8s ease-in-out infinite 2s', pointerEvents: 'none',
      }} />
      <svg width="100" height="100" style={{ position: 'absolute', top: 60, right: 100, opacity: 0.15, animation: 'spinSlow 22s linear infinite', pointerEvents: 'none' }} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill="none" stroke={wine} strokeWidth="1.5" strokeDasharray="7 5" />
      </svg>
      <svg width="48" height="48" style={{ position: 'absolute', top: 48, left: 48, opacity: 0.2 }} viewBox="0 0 48 48">
        <path d="M4 44 V4 H44" fill="none" stroke={wine} strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <svg width="48" height="48" style={{ position: 'absolute', bottom: 48, right: 48, opacity: 0.2 }} viewBox="0 0 48 48">
        <path d="M44 4 V44 H4" fill="none" stroke={wine} strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <div style={{ position: 'absolute', top: 120, right: '20%', color: wine, opacity: 0.3, fontSize: 20, animation: 'floatY 5s ease-in-out infinite', pointerEvents: 'none' }}>✦</div>
      <div style={{ position: 'absolute', bottom: 160, right: 80, color: wine, opacity: 0.2, fontSize: 14, animation: 'floatY 4s ease-in-out infinite 1.5s', pointerEvents: 'none' }}>◆</div>
      <div style={{ position: 'absolute', top: 300, left: 80, color: wine, opacity: 0.3, fontSize: 16, animation: 'floatY 4s ease-in-out infinite 2s', pointerEvents: 'none' }}>✦</div>

      {/* ── Container diperlebar menjadi 1200px ── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <Reveal dir="up" delay={0}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 56 }}>
            <span style={{ fontSize: 11, letterSpacing: '0.22em', color: wine, textTransform: 'uppercase', fontWeight: 500, whiteSpace: 'nowrap' }}>
              04 — Selected Projects
            </span>
            <div style={{ flex: 1, height: 1, background: '#2a2a2a' }} />
          </div>
        </Reveal>

        <Reveal dir="up" delay={0.06}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, flexWrap: 'wrap', gap: 24 }}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(34px, 3.8vw, 52px)',
              fontWeight: 700, color: '#f0ece6',
              lineHeight: 1.1, margin: 0,
            }}>
              Projects &<br />
              <em style={{ color: wine }}>Case Studies.</em>
            </h2>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {[['7', 'Projects'], ['3', 'Categories'], ['2026', 'Latest']].map(([n, l]) => (
                <div key={l} style={{
                  background: '#1e1e1e', border: '1px solid #2a2a2a',
                  borderRadius: 16, padding: '12px 24px', textAlign: 'center',
                }}>
                  <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 24, fontWeight: 700, color: wine, margin: 0 }}>{n}</p>
                  <p style={{ fontSize: 11, color: '#666', margin: '4px 0 0', letterSpacing: '0.08em' }}>{l}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal dir="up" delay={0.12}>
          <div style={{ display: 'flex', gap: 12, marginBottom: 48, flexWrap: 'wrap' }}>
            {filters.map(f => (
              <button
                key={f}
                className={`filter-btn${active === f ? ' active-filter' : ''}`}
                style={{ background: active === f ? wine : 'transparent', color: active === f ? '#fff' : '#666' }}
                onClick={() => setActive(f)}
              >{f}</button>
            ))}
          </div>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <Reveal dir="up" delay={0.1}>
          <p style={{ marginTop: 56, textAlign: 'center', fontSize: 13, color: '#555', fontStyle: 'italic' }}>
            Klik setiap card untuk melihat detail metode STAR & link project ✦
          </p>
        </Reveal>
      </div>
    </section>
  )
}
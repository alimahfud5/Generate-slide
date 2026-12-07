
import React from 'react'
import {
  ShieldCheck,
  LayoutDashboard,
  FilePlus,
  Images,
  Settings,
  ChartNoAxesCombined,
  Presentation,
  Download
} from 'lucide-react'

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <ShieldCheck size={38} />
          <div>
            <h2>GEN-PAPARAN</h2>
            <small>POLRI INFOGRAPHIC STUDIO</small>
          </div>
        </div>

        <nav>
          <div className="nav-item active">
            <LayoutDashboard size={19} />
            Dashboard
          </div>
          <div className="nav-item">
            <FilePlus size={19} />
            Buat Paparan
          </div>
          <div className="nav-item">
            <Images size={19} />
            Template Desain
          </div>
          <div className="nav-item">
            <ChartNoAxesCombined size={19} />
            Data & Statistik
          </div>
          <div className="nav-item">
            <Settings size={19} />
            Pengaturan
          </div>
        </nav>

        <div className="sidebar-footer">
          GENERATOR PAPARAN POLRI
          <br />Versi 1.0
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <small>APLIKASI PRESENTASI DIGITAL</small>
            <h2>Dashboard</h2>
          </div>
          <div className="user-icon">
            <ShieldCheck size={23} />
          </div>
        </header>

        <section className="welcome">
          <div>
            <span className="eyebrow">POLISI BERSAMA MASYARAKAT</span>
            <h1>Generator Paparan Polri</h1>
            <p>
              Buat paparan analisa dan evaluasi dengan
              desain profesional, cepat dan mudah.
            </p>
          </div>
          <Presentation size={90} className="hero-icon" />
        </section>

        <section className="stats">
          <div className="stat-card">
            <FilePlus />
            <h2>0</h2>
            <p>Total Paparan</p>
          </div>
          <div className="stat-card">
            <Images />
            <h2>5</h2>
            <p>Template Desain</p>
          </div>
          <div className="stat-card">
            <Download />
            <h2>4</h2>
            <p>Format Ekspor</p>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Mulai Membuat Paparan</h2>
              <p>Pilih jenis paparan yang ingin dibuat.</p>
            </div>
          </div>

          <div className="template-grid">
            {[
              ['01', 'Sampul Paparan', 'Cover presentasi'],
              ['02', 'Data Statistik', 'Angka dan grafik'],
              ['03', 'Analisa Evaluasi', 'Temuan dan evaluasi'],
              ['04', 'Tabel Kinerja', 'Data perbandingan'],
              ['05', 'Rekomendasi', 'Arah dan tindak lanjut']
            ].map(item => (
              <div className="template-card" key={item[0]}>
                <span>{item[0]}</span>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </div>
            ))}
          </div>
        </section>

        <footer>
          GENERATOR PAPARAN POLRI © 2026
        </footer>
      </main>
    </div>
  )
}

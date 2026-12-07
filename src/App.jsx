
import React, { useState } from 'react'
import {
  ShieldCheck, LayoutDashboard, FilePlus, Images, Settings,
  Plus, Trash2, Copy, Save, ImagePlus, ChevronUp,
  ChevronDown, Presentation, Palette
} from 'lucide-react'

const types = [
  ['cover', 'Sampul Paparan'],
  ['stat', 'Data Statistik'],
  ['analysis', 'Analisa & Evaluasi'],
  ['table', 'Tabel Kinerja'],
  ['recommend', 'Rekomendasi']
]

const themes = [
  ['gold', 'Emas Elegan'],
  ['red', 'Merah Polri'],
  ['dark', 'Hitam Emas'],
  ['split', 'Split Modern'],
  ['clean', 'Putih Profesional']
]

const defaultMetrics = [
  { value: '85%', label: 'CAPAIAN' },
  { value: '120', label: 'KEGIATAN' },
  { value: '24', label: 'TINDAK LANJUT' }
]

const initial = [
  {
    id: 1, type: 'cover', template: 'gold',
    title: 'ANALISA DAN EVALUASI',
    subtitle: '8 QUICK WINS NASIONAL',
    body: 'Polisi Bersama Masyarakat',
    notes: 'INTEGRITAS • SOLIDITAS • SINERGITAS',
    period: 'Periode 13 November – 2 Desember 2026',
    image: '', metrics: defaultMetrics,
    tableText: 'Program 1 | 100 | 85\nProgram 2 | 100 | 92'
  },
  {
    id: 2, type: 'stat', template: 'red',
    title: 'CAPAIAN PROGRAM QUICK WINS',
    subtitle: 'DATA DAN STATISTIK',
    body: 'Ringkasan capaian kegiatan pada periode pelaporan.',
    notes: 'Data capaian telah diverifikasi.',
    period: 'Periode pelaporan 2026',
    image: '', metrics: defaultMetrics,
    tableText: 'Program 1 | 100 | 85\nProgram 2 | 100 | 92'
  },
  {
    id: 3, type: 'analysis', template: 'dark',
    title: 'TEMUAN DAN ARAH KEBIJAKAN',
    subtitle: 'ANALISA DAN EVALUASI',
    body: 'Tuliskan temuan utama berdasarkan data.',
    notes: 'TEMUAN:\n• Temuan pertama\n• Temuan kedua\n\nARAH:\n• Rekomendasi tindak lanjut',
    period: 'Evaluasi periode berjalan',
    image: '', metrics: defaultMetrics,
    tableText: 'Program 1 | 100 | 85'
  }
]

function makeSlide(id, type = 'analysis') {
  return {
    id, type, template: 'gold',
    title: types.find(t => t[0] === type)?.[1].toUpperCase(),
    subtitle: 'POLISI BERSAMA MASYARAKAT',
    body: 'Tuliskan ringkasan informasi di sini.',
    notes: '• Poin informasi pertama\n• Poin informasi kedua\n• Tindak lanjut',
    period: 'Periode pelaporan 2026',
    image: '',
    metrics: [
      { value: '0', label: 'INDIKATOR 1' },
      { value: '0', label: 'INDIKATOR 2' },
      { value: '0', label: 'INDIKATOR 3' }
    ],
    tableText: 'Program 1 | 0 | 0\nProgram 2 | 0 | 0'
  }
}

function Preview({ slide, number, total }) {
  const cover = slide.type === 'cover'
  const rows = (slide.tableText || '').split('\n')
    .map(line => line.split('|').map(x => x.trim()))
    .filter(row => row.some(Boolean))

  return (
    <div className={`slide-art theme-${slide.template || 'gold'} ${cover ? 'cover-art' : ''}`}>
      <div className="art-header">
        <div className="art-logo">
          <ShieldCheck size={27}/>
          <span>POLRI<small>BERSAMA MASYARAKAT</small></span>
        </div>
        <span className="art-label">PAPARAN RESMI</span>
      </div>

      <div className="art-content">
        <div className="art-subtitle">{slide.subtitle}</div>
        <h1>{slide.title || 'Judul Paparan'}</h1>

        {cover ? (
          <>
            <h2>{slide.body}</h2>
            <p className="art-period">{slide.period}</p>
            <div className="cover-notes">{slide.notes}</div>
          </>
        ) : (
          <>
            <p className="art-body">{slide.body}</p>

            {slide.type === 'stat' && (
              <div className="stat-boxes">
                {(slide.metrics || defaultMetrics).map((m, i) => (
                  <div key={i}>
                    <b>{m.value}</b>
                    <small>{m.label}</small>
                  </div>
                ))}
              </div>
            )}

            {slide.type === 'table' && (
              <div className="mini-table">
                <div><b>INDIKATOR</b><b>TARGET</b><b>CAPAIAN</b></div>
                {rows.map((r, i) => (
                  <div key={i}>
                    <span>{r[0] || '-'}</span>
                    <span>{r[1] || '-'}</span>
                    <span>{r[2] || '-'}</span>
                  </div>
                ))}
              </div>
            )}

            {slide.type !== 'stat' && slide.type !== 'table' && (
              <div className="art-notes">{slide.notes}</div>
            )}

            {slide.image && (
              <img className="art-image" src={slide.image} alt="Dokumentasi"/>
            )}
            <p className="art-period">{slide.period}</p>
          </>
        )}
      </div>

      <div className="art-footer">
        <span>POLISI BERSAMA MASYARAKAT</span>
        <b>{String(number).padStart(2, '0')} / {String(total).padStart(2, '0')}</b>
      </div>
    </div>
  )
}

export default function App() {
  const [slides, setSlides] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('gen-paparan-slides'))
      return Array.isArray(saved) && saved.length
        ? saved.map(s => ({
            ...s,
            template: s.template || 'gold',
            metrics: s.metrics || defaultMetrics,
            tableText: s.tableText || 'Program 1 | 0 | 0'
          }))
        : initial
    } catch {
      return initial
    }
  })

  const [selected, setSelected] = useState(1)
  const [message, setMessage] = useState('Siap digunakan')

  const index = Math.max(0, slides.findIndex(s => s.id === selected))
  const current = slides[index] || slides[0]

  function update(key, value) {
    setSlides(old => old.map(s =>
      s.id === selected ? { ...s, [key]: value } : s
    ))
    setMessage('Ada perubahan belum disimpan')
  }

  function updateMetric(i, key, value) {
    const metrics = [...(current.metrics || defaultMetrics)]
    metrics[i] = { ...metrics[i], [key]: value }
    update('metrics', metrics)
  }

  function addSlide(type = 'analysis') {
    const id = Math.max(0, ...slides.map(s => s.id)) + 1
    setSlides(old => [...old, makeSlide(id, type)])
    setSelected(id)
    setMessage('Slide baru ditambahkan')
  }

  function removeSlide() {
    if (slides.length <= 1) return
    const next = slides.filter(s => s.id !== selected)
    setSlides(next)
    setSelected(next[Math.max(0, index - 1)].id)
    setMessage('Slide dihapus')
  }

  function duplicateSlide() {
    const id = Math.max(0, ...slides.map(s => s.id)) + 1
    setSlides(old => [
      ...old,
      { ...current, id, title: current.title + ' - SALINAN' }
    ])
    setSelected(id)
    setMessage('Slide berhasil digandakan')
  }

  function move(direction) {
    const target = index + direction
    if (target < 0 || target >= slides.length) return
    const next = [...slides]
    ;[next[index], next[target]] = [next[target], next[index]]
    setSlides(next)
    setMessage('Urutan slide diubah')
  }

  function save() {
    try {
      localStorage.setItem('gen-paparan-slides', JSON.stringify(slides))
      setMessage('Berhasil disimpan di perangkat')
    } catch {
      setMessage('Penyimpanan gagal. Kurangi ukuran foto.')
    }
  }

  function upload(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      alert('Pilih file gambar.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran foto maksimal 2 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => update('image', reader.result)
    reader.readAsDataURL(file)
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <ShieldCheck size={34}/>
          <div><h2>GEN-PAPARAN</h2><small>POLRI INFOGRAPHIC STUDIO</small></div>
        </div>
        <nav>
          <div className="nav-item"><LayoutDashboard size={18}/> Dashboard</div>
          <div className="nav-item active"><FilePlus size={18}/> Editor Paparan</div>
          <div className="nav-item"><Images size={18}/> Template Desain</div>
          <div className="nav-item"><Settings size={18}/> Pengaturan</div>
        </nav>
        <div className="sidebar-footer">GENERATOR PAPARAN POLRI<br/>VERSI 1.1</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><small>RUANG KERJA / EDITOR</small><h2>Editor Paparan</h2></div>
          <button className="save-button" onClick={save}><Save size={16}/> Simpan</button>
        </header>

        <section className="welcome editor-welcome">
          <div>
            <span className="eyebrow">POLISI BERSAMA MASYARAKAT</span>
            <h1>Ruang Kerja Paparan</h1>
            <p>Satu paparan, banyak desain. Atur template untuk setiap halaman.</p>
            <small className="save-status">{message}</small>
          </div>
          <Presentation size={65} className="hero-icon"/>
        </section>

        <div className="editor-layout">
          <section className="content-card">
            <div className="panel-heading">
              <div><h3>Daftar Slide</h3><small>{slides.length} halaman</small></div>
              <button className="icon-button" onClick={() => addSlide()}><Plus size={18}/></button>
            </div>

            <div className="slide-list">
              {slides.map((slide, i) => (
                <button key={slide.id}
                  onClick={() => setSelected(slide.id)}
                  className={'slide-item ' + (selected === slide.id ? 'selected' : '')}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span>
                    <strong>{slide.title || 'Tanpa judul'}</strong>
                    <small>
                      {types.find(t => t[0] === slide.type)?.[1]} •
                      {themes.find(t => t[0] === slide.template)?.[1]}
                    </small>
                  </span>
                </button>
              ))}
            </div>

            <div className="add-slide-group">
              <button className="add-button" onClick={() => addSlide()}>
                <Plus size={16}/> Tambah Slide
              </button>
              <select defaultValue="" onChange={e => {
                if (e.target.value) addSlide(e.target.value)
                e.target.value = ''
              }}>
                <option value="" disabled>Tambah berdasarkan jenis...</option>
                {types.map(t => <option value={t[0]} key={t[0]}>{t[1]}</option>)}
              </select>
            </div>
          </section>

          <section className="content-card">
            <div className="panel-heading">
              <div><h3>Pengaturan Konten</h3><small>Edit slide terpilih</small></div>
              <Palette size={19} color="#a9782c"/>
            </div>

            <div className="fields">
              <label>Jenis slide</label>
              <select value={current.type} onChange={e => update('type', e.target.value)}>
                {types.map(t => <option value={t[0]} key={t[0]}>{t[1]}</option>)}
              </select>

              <label>Desain visual slide ini</label>
              <select value={current.template || 'gold'} onChange={e => update('template', e.target.value)}>
                {themes.map(t => <option value={t[0]} key={t[0]}>{t[1]}</option>)}
              </select>
              <small className="field-help">Desain berlaku hanya untuk halaman yang dipilih.</small>

              <label>Judul utama</label>
              <input value={current.title} onChange={e => update('title', e.target.value)}/>

              <label>Subjudul</label>
              <input value={current.subtitle} onChange={e => update('subtitle', e.target.value)}/>

              <label>Isi / ringkasan</label>
              <textarea rows="3" value={current.body} onChange={e => update('body', e.target.value)}/>

              {current.type === 'stat' && (
                <div className="data-editor">
                  <h4>Data statistik</h4>
                  {(current.metrics || defaultMetrics).map((m, i) => (
                    <div className="metric-editor" key={i}>
                      <label>Indikator {i + 1} — angka</label>
                      <input value={m.value} onChange={e => updateMetric(i, 'value', e.target.value)}/>
                      <label>Nama indikator</label>
                      <input value={m.label} onChange={e => updateMetric(i, 'label', e.target.value)}/>
                    </div>
                  ))}
                </div>
              )}

              {current.type === 'table' && (
                <div className="data-editor">
                  <h4>Isi tabel</h4>
                  <small className="field-help">Satu baris per indikator. Pisahkan kolom dengan tanda |. Urutan: Indikator | Target | Capaian.</small>
                  <textarea rows="5" value={current.tableText || ''}
                    onChange={e => update('tableText', e.target.value)}
                    placeholder={'Program 1 | 100 | 85\nProgram 2 | 100 | 92'}/>
                </div>
              )}

              <label>Temuan / keterangan</label>
              <textarea rows="5" value={current.notes} onChange={e => update('notes', e.target.value)}/>

              <label>Periode / tanggal</label>
              <input value={current.period} onChange={e => update('period', e.target.value)}/>

              <label>Foto dokumentasi</label>
              <label className="upload-button"><ImagePlus size={18}/> Pilih foto
                <input type="file" accept="image/*" onChange={upload}/>
              </label>
              {current.image && <button className="remove-button" onClick={() => update('image', '')}>Hapus foto</button>}
            </div>

            <div className="slide-actions">
              <button onClick={duplicateSlide}><Copy size={14}/> Duplikat</button>
              <button onClick={() => move(-1)} disabled={index === 0}><ChevronUp size={14}/> Naik</button>
              <button onClick={() => move(1)} disabled={index === slides.length - 1}><ChevronDown size={14}/> Turun</button>
              <button className="delete-button" onClick={removeSlide} disabled={slides.length <= 1}><Trash2 size={14}/> Hapus</button>
            </div>
          </section>

          <section className="content-card preview-card">
            <div className="panel-heading">
              <div><h3>Preview Paparan</h3><small>Format layar 16:9</small></div>
              <span className="preview-label">LIVE</span>
            </div>
            <div className="preview-stage">
              <Preview slide={current} number={index + 1} total={slides.length}/>
            </div>
            <div className="preview-caption">
              Slide {index + 1} dari {slides.length} •
              {themes.find(t => t[0] === current.template)?.[1]}
            </div>
          </section>
        </div>

        <footer>GENERATOR PAPARAN POLRI © 2026</footer>
      </main>
    </div>
  )
}

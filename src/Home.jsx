import { useEffect, useRef, useState } from 'react'
import { CATS, CATC, TOOLS } from './catalog.js'
import { PAGES, HOME, INFO, HOME_SECTIONS, HOME_FAQ, pageMeta } from './seo.js'
import ToolDialog from './ToolDialog.jsx'
import CropDialog from './CropDialog.jsx'

const slugOf = id => PAGES.find(p => p.id === id)?.slug

// Heading + paragraphs + bullet list + links (About, Privacy, Terms, Contact aur Home ke text ke liye)
function Sections({ items }) {
  return items.map(s => (
    <section key={s.h}>
      <h2>{s.h}</h2>
      {s.p?.map(t => <p key={t}>{t}</p>)}
      {s.ul && <ul>{s.ul.map(t => <li key={t}>{t}</li>)}</ul>}
      {s.links && <ul>{s.links.map(([label, href]) => <li key={href}><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{label}</a></li>)}</ul>}
    </section>
  ))
}

export default function Home({ busy, path, navigate, onEdit, onFrom, onTo, onTool }) {
  const [cat, setCat] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const input = useRef()
  const pending = useRef(null)
  const slug = path.replace(/^\/|\/$/g, '')
  const page = PAGES.find(p => p.slug === slug)
  const tool = page && TOOLS.find(t => t.id === page.id)
  const info = INFO.find(p => p.slug === slug)
  const meta = page ? pageMeta(page) : info || HOME
  const shown = TOOLS.filter(t => cat === 'all' || t.cat === cat)

  useEffect(() => {
    setShowModal(false)
  }, [path])

  useEffect(() => {
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [meta.title])

  const go = (e, p, after) => { e.preventDefault(); navigate(p); after?.() }
  const pickFile = t => {
    pending.current = t
    input.current.accept = t.accept
    input.current.multiple = !!t.multi
    input.current.click()
  }
  const picked = e => {
    const f = [...e.target.files]
    e.target.value = ''
    const t = pending.current
    if (!f.length || !t) return
    if (t.kind === 'edit') onEdit(f[0])
    else if (t.kind === 'from') onFrom(t.key, f[0])
    else onTo(t.key, f)
  }

  return (
    <div className="home" onDragOver={e => e.preventDefault()}
         onDrop={e => { e.preventDefault(); if (!page && !info && e.dataTransfer.files[0]) onEdit(e.dataTransfer.files[0]) }}>
      <nav className="nav">
        <a className="logo" href="/" onClick={e => go(e, '/')}>PDF Editor</a>
        <a href="/merge-pdf" onClick={e => go(e, '/merge-pdf')}>Merge PDF</a>
        <a href="/split-pdf" onClick={e => go(e, '/split-pdf')}>Split PDF</a>
        <a href="/edit-pdf" onClick={e => go(e, '/edit-pdf')}>Edit PDF</a>
        <a href="/" onClick={e => go(e, '/', () => setCat('convert'))}>Convert PDF</a>
        <a href="/" onClick={e => go(e, '/', () => setCat('all'))}>All tools</a>
        <a href="/about-us" onClick={e => go(e, '/about-us')}>About</a>
        <span className="grow" />
        <span className="free">100% free · no login required</span>
      </nav>

      {page ? (
        <main className="page-wrap">
          <h1>{meta.h1}</h1>
          <p className="lead">{meta.intro}</p>
          <div className="toolbox" style={{ margin: '25px 0' }}>
            {tool.kind === 'tool' ? (
              <button className="btn primary big" onClick={() => setShowModal(true)} disabled={busy}>
                Start {page.name}
              </button>
            ) : (
              <button className="btn primary big" onClick={() => pickFile(tool)} disabled={busy}>
                {tool.multi ? 'Choose images' : tool.kind === 'to' ? 'Choose file' : 'Choose PDF file'}
              </button>
            )}
          </div>

          {showModal && tool.id === 'crop' && (
            <CropDialog key={tool.id} tool={tool} busy={busy} onRun={onTool} onClose={() => setShowModal(false)} />
          )}
          {showModal && tool.kind === 'tool' && tool.id !== 'crop' && (
            <ToolDialog key={tool.id} inline tool={tool} busy={busy} onRun={onTool} onClose={() => setShowModal(false)} />
          )}

          <h2>How to use {page.name}</h2>
          <ol>{meta.steps.map(s => <li key={s}>{s}</li>)}</ol>
          <h2>Frequently asked questions</h2>
          {meta.faq.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </main>
      ) : info ? (
        <main className="page-wrap">
          <h1>{info.h1}</h1>
          <p className="lead">{info.intro}</p>
          <Sections items={info.sections} />
        </main>
      ) : (
        <>
          <header className="hero">
            <h1>{HOME.h1}</h1>
            <p>{HOME.intro} You can also drag a PDF here to start editing right away.</p>
          </header>
          <div className="tabs">
            {CATS.map(([id, label]) => <button key={id} className={'tab' + (cat === id ? ' on' : '')} onClick={() => setCat(id)}>{label}</button>)}
          </div>
          <main className="tools">
            {shown.map(t => {
              const inner = (
                <>
                  <span className="ico" style={{ background: CATC[t.cat] }}>{t.icon}</span>
                  <strong>{t.title}</strong>
                  <span className="d">{t.desc}</span>
                  {!t.ready && <em className="badge soon">Coming soon</em>}
                </>
              )
              const s = slugOf(t.id)
              return t.ready && s
                ? <a key={t.id} className="tool" href={'/' + s} onClick={e => go(e, '/' + s)}>{inner}</a>
                : <div key={t.id} className="tool soon">{inner}</div>
            })}
          </main>
          <section className="page-wrap about-site">
            <Sections items={HOME_SECTIONS} />
            <h2>Frequently asked questions</h2>
            {HOME_FAQ.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </section>
        </>
      )}

      <input ref={input} type="file" hidden onChange={picked} />
      {busy && <div className="toast">Working, please wait...</div>}
      <footer className="foot">
        <div className="flinks">{PAGES.map(p => <a key={p.slug} href={'/' + p.slug} onClick={e => go(e, '/' + p.slug)}>{p.name}</a>)}</div>
        <div className="flinks info">{INFO.map(p => <a key={p.slug} href={'/' + p.slug} onClick={e => go(e, '/' + p.slug)}>{p.name}</a>)}</div>
        &copy; {new Date().getFullYear()} PDF Editor. All files are processed in your browser and are never uploaded to a server.
      </footer>
    </div>
  )
}

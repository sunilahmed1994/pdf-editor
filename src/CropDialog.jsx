import { useState, useRef, useEffect } from 'react'
import * as pdfjs from 'pdfjs-dist'

export default function CropDialog({ tool, busy, onRun, onClose }) {
  const [file, setFile] = useState(null)
  const [pdfDoc, setPdfDoc] = useState(null)
  const [pageNum, setPageNum] = useState(0)
  const [numPages, setNumPages] = useState(0)
  const [pageSize, setPageSize] = useState({ width: 0, height: 0 })
  const [cropRect, setCropRect] = useState({ x: 20, y: 20, w: 200, h: 200 })
  const [applyAll, setApplyAll] = useState(true)
  const [loading, setLoading] = useState(false)

  const canvasRef = useRef()
  const renderTaskRef = useRef()
  const scale = 1.2

  useEffect(() => {
    if (!file) return
    let active = true
    setLoading(true)
    file.arrayBuffer().then(buf => {
      pdfjs.getDocument({ data: buf.slice() }).promise.then(doc => {
        if (!active) return
        setPdfDoc(doc)
        setNumPages(doc.numPages)
        setPageNum(0)
        setLoading(false)
      })
    })
    return () => { active = false }
  }, [file])

  useEffect(() => {
    if (!pdfDoc) return
    let active = true
    pdfDoc.getPage(pageNum + 1).then(page => {
      if (!active) return
      const viewport = page.getViewport({ scale })
      const canvas = canvasRef.current
      if (!canvas) return
      canvas.width = viewport.width
      canvas.height = viewport.height
      setPageSize({ width: viewport.width, height: viewport.height })
      setCropRect({
        x: viewport.width * 0.1,
        y: viewport.height * 0.1,
        w: viewport.width * 0.8,
        h: viewport.height * 0.8
      })
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel()
      }
      const ctx = canvas.getContext('2d')
      const renderTask = page.render({ canvasContext: ctx, viewport })
      renderTaskRef.current = renderTask
      renderTask.promise.catch(() => {})
    })
    return () => { active = false }
  }, [pdfDoc, pageNum])

  const [dragState, setDragState] = useState(null)

  const handleMouseDown = (e, mode) => {
    e.stopPropagation()
    const clientX = e.clientX || e.touches?.[0]?.clientX
    const clientY = e.clientY || e.touches?.[0]?.clientY
    setDragState({ mode, startX: clientX, startY: clientY, initRect: { ...cropRect } })
  }

  const handleMouseMove = e => {
    if (!dragState) return
    const clientX = e.clientX || e.touches?.[0]?.clientX
    const clientY = e.clientY || e.touches?.[0]?.clientY
    const dx = clientX - dragState.startX
    const dy = clientY - dragState.startY
    const { x, y, w, h } = dragState.initRect
    const maxW = pageSize.width
    const maxH = pageSize.height

    if (dragState.mode === 'move') {
      let nx = Math.max(0, Math.min(maxW - w, x + dx))
      let ny = Math.max(0, Math.min(maxH - h, y + dy))
      setCropRect({ x: nx, y: ny, w, h })
    } else if (dragState.mode === 'se') {
      let nw = Math.max(50, Math.min(maxW - x, w + dx))
      let nh = Math.max(50, Math.min(maxH - y, h + dy))
      setCropRect({ x, y, w: nw, h: nh })
    } else if (dragState.mode === 'nw') {
      let nx = Math.max(0, Math.min(x + w - 50, x + dx))
      let ny = Math.max(0, Math.min(y + h - 50, y + dy))
      let nw = w - (nx - x)
      let nh = h - (ny - y)
      setCropRect({ x: nx, y: ny, w: nw, h: nh })
    }
  }

  const handleMouseUp = () => setDragState(null)

  useEffect(() => {
    if (!dragState) return
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchmove', handleMouseMove)
    window.addEventListener('touchend', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchmove', handleMouseMove)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [dragState, pageSize])

  const handleCrop = async () => {
    if (!file || !pdfDoc) return
    const pdfPage = await pdfDoc.getPage(pageNum + 1)
    const unscaledViewport = pdfPage.getViewport({ scale: 1 })
    const pdfH = unscaledViewport.height

    const rx = cropRect.x / scale
    const rw = cropRect.w / scale
    const ryFromTop = cropRect.y / scale
    const rh = cropRect.h / scale

    const pdfX = rx
    const pdfWidth = rw
    const pdfHeight = rh
    const pdfY = pdfH - ryFromTop - pdfHeight

    const box = { x: pdfX, y: pdfY, width: pdfWidth, height: pdfHeight }
    const ranges = applyAll ? undefined : String(pageNum + 1)

    await onRun(tool.id, [file], { box, ranges })
    onClose()
  }

  return (
    <div className="modal" onClick={busy ? undefined : onClose}>
      <div className="card crop-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '700px', width: '95vw', textAlign: 'center' }}>
        <h2>{tool.title}</h2>
        <p className="muted">Drag the box or corners to select the area you want to crop.</p>

        {!file ? (
          <label className="btn primary" style={{ display: 'inline-block', margin: '20px 0', cursor: 'pointer' }}>
            Choose PDF File
            <input type="file" hidden accept="application/pdf" onChange={e => { if (e.target.files[0]) setFile(e.target.files[0]); e.target.value = '' }} />
          </label>
        ) : loading ? (
          <p className="muted" style={{ padding: '40px 0' }}>Loading PDF preview...</p>
        ) : (
          <>
            <div style={{ position: 'relative', display: 'inline-block', margin: '10px auto', background: '#222', overflow: 'hidden', borderRadius: '6px', maxHeight: '55vh', maxWidth: '100%' }}>
              <canvas ref={canvasRef} style={{ display: 'block', maxWidth: '100%', height: 'auto' }} />

              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <div style={{
                  position: 'absolute',
                  left: cropRect.x, top: cropRect.y, width: cropRect.w, height: cropRect.h,
                  boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.6)',
                  border: '2px dashed #fff',
                  pointerEvents: 'auto',
                  cursor: 'move'
                }} onMouseDown={e => handleMouseDown(e, 'move')}
                   onTouchStart={e => handleMouseDown(e, 'move')}>

                  <div style={{ position: 'absolute', left: -6, top: -6, width: 12, height: 12, background: '#fff', border: '1px solid #333', cursor: 'nwse-resize', pointerEvents: 'auto' }}
                       onMouseDown={e => handleMouseDown(e, 'nw')}
                       onTouchStart={e => handleMouseDown(e, 'nw')} />
                  <div style={{ position: 'absolute', right: -6, bottom: -6, width: 12, height: 12, background: '#fff', border: '1px solid #333', cursor: 'nwse-resize', pointerEvents: 'auto' }}
                       onMouseDown={e => handleMouseDown(e, 'se')}
                       onTouchStart={e => handleMouseDown(e, 'se')} />
                </div>
              </div>
            </div>

            {numPages > 1 && (
              <div className="row" style={{ justifyContent: 'center', gap: '10px', margin: '10px 0' }}>
                <button className="btn" disabled={pageNum === 0} onClick={() => setPageNum(p => p - 1)}>Previous</button>
                <span>Page {pageNum + 1} of {numPages}</span>
                <button className="btn" disabled={pageNum === numPages - 1} onClick={() => setPageNum(p => p + 1)}>Next</button>
              </div>
            )}

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', margin: '10px 0', cursor: 'pointer' }}>
              <input type="checkbox" checked={applyAll} onChange={e => setApplyAll(e.target.checked)} />
              Apply crop to all pages
            </label>
          </>
        )}

        <div className="row" style={{ marginTop: '15px', justifyContent: 'center' }}>
          <button className="btn" onClick={onClose} disabled={busy}>Cancel</button>
          {file && <button className="btn" onClick={() => setFile(null)} disabled={busy}>Choose another</button>}
          <button className="btn primary" onClick={handleCrop} disabled={!file || busy}>{busy ? 'Processing...' : 'Crop & Download'}</button>
        </div>
      </div>
    </div>
  )
}

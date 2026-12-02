// SEO data: har tool page ka title/description/content. Browser app aur scripts/prerender.mjs dono isko use karte hain.
export const SITE_NAME = 'PDF Editor'

export const HOME = {
  title: 'PDF Editor – Free Online PDF Tools, No Login Required',
  description: 'Merge, split, edit, crop, rotate and convert PDF files online for free. Secure client-side processing means your files never leave your browser.',
  h1: 'Every PDF tool, in one place',
  intro: 'Merge, split, edit, crop, rotate, watermark and convert PDFs instantly. 100% free, no login needed, and files never leave your device.'
}

const P = (id, slug, name, what, note, steps, longDesc) => ({ id, slug, name, what, note, steps, longDesc })
const STEPS = ['Choose your PDF file or files.', 'Configure your settings directly in the browser.', 'Process instantly and download your result.']

export const PAGES = [
  P('merge', 'merge-pdf', 'Merge PDF', 'combine multiple PDF files into one master document securely', 'Add your PDF files in any order. Drag and drop to rearrange them before combining them into a single, cohesive PDF document.', STEPS, 'Merging PDF files is essential when you need to combine reports, invoices, or chapters into a single file. Our online PDF merger runs entirely in your browser using high-performance WebAssembly and JavaScript libraries, ensuring lightning-fast speeds and complete privacy.'),
  P('split', 'split-pdf', 'Split PDF', 'split a large PDF into separate single-page or multi-page documents', 'Split every page into individual PDF files or specify custom page ranges (e.g., 1-3, 5, 8-) to extract exact sections into a ZIP archive.', STEPS, 'Splitting large PDF documents makes it easy to share specific chapters, invoices, or sections. You can split documents instantly without uploading sensitive files to external cloud servers.'),
  P('remove', 'remove-pdf-pages', 'Remove PDF Pages', 'delete unwanted or blank pages from a PDF document', 'Specify the page numbers or ranges you wish to delete (e.g., 1, 3-5). The remaining pages are compiled into a clean new PDF.', STEPS, 'Cleaning up PDF documents by removing blank pages, outdated sections, or confidential sheets is fast and straightforward with our browser-based remover tool.'),
  P('extract', 'extract-pdf-pages', 'Extract PDF Pages', 'create a new PDF containing only your selected pages', 'Select exact page numbers or ranges to keep (e.g., 1-3, 7). A brand new PDF is generated containing solely those pages.', STEPS, 'Extract specific pages from large manuals, contracts, or books without installing heavy software or uploading confidential documents online.'),
  P('rotate', 'rotate-pdf', 'Rotate PDF', 'rotate PDF pages 90, 180, or 270 degrees', 'Choose your desired rotation angle and apply it to all pages or specific page ranges instantly.', STEPS, 'Fix upside-down scanned documents or misoriented pages in seconds with our client-side rotation utility.'),
  P('numbers', 'add-page-numbers-to-pdf', 'Add Page Numbers to PDF', 'insert professional page numbers onto every page of a PDF', 'Select the position (top center, bottom center, corners) and starting page number to automatically paginate your document.', STEPS, 'Paginate reports, academic papers, and legal documents cleanly with customizable positioning and numbering sequences.'),
  P('watermark', 'add-watermark-to-pdf', 'Add Watermark to PDF', 'stamp customized text watermarks across every page of your PDF', 'Type your watermark text (e.g., CONFIDENTIAL, DRAFT), adjust font size, opacity, and angle for professional document security.', STEPS, 'Protect intellectual property and confidential documents by stamping clear diagonal text watermarks directly in your browser.'),
  P('crop', 'crop-pdf', 'Crop PDF', 'visually crop margins and trim PDF pages with interactive selection', 'Select your PDF, drag the interactive crop box over the page preview to choose the exact area to keep, and apply to single or all pages.', STEPS, 'Remove unwanted margins, white spaces, or sidebars from PDF documents easily using our visual interactive cropping tool.'),
  P('edit', 'edit-pdf', 'Edit PDF', 'add text, images, and edit existing text in a PDF document', 'Add new text boxes and images, drag them into position, or click existing text to edit or whiteout securely.', STEPS, 'Make quick edits, fill out forms, add signatures, or update text in PDF files directly in your browser without Adobe Acrobat.'),
  P('from-docx', 'pdf-to-word', 'PDF to Word', 'convert PDF documents into editable Microsoft Word (.docx) files', 'Tables and text formatting are automatically detected and converted into fully editable Word documents.', STEPS, 'Convert read-only PDF reports and invoices into editable Word documents quickly and privately.'),
  P('from-xlsx', 'pdf-to-excel', 'PDF to Excel', 'extract tabular PDF data into Microsoft Excel (.xlsx) spreadsheets', 'Each page and table is parsed and formatted into structured columns and rows for spreadsheet analysis.', STEPS, 'Extract financial statements and data tables from PDFs straight into Excel spreadsheets without manual retyping.'),
  P('from-pptx', 'pdf-to-powerpoint', 'PDF to PowerPoint', 'convert PDF presentations into editable PowerPoint (.pptx) slides', 'Each PDF page is converted into a structured slide with movable text boxes.', STEPS, 'Convert static PDF slide decks back into editable PowerPoint presentations effortlessly.'),
  P('from-pptx-img', 'pdf-to-powerpoint-images', 'PDF to PowerPoint (Images)', 'turn every PDF page into high-resolution PowerPoint slides as images', 'Every PDF page becomes a crisp slide image preserving 100% of the original visual layout.', STEPS, 'Present PDF slide decks as image slides when layout fidelity is paramount.'),
  P('from-jpg', 'pdf-to-jpg', 'PDF to JPG', 'convert each page of a PDF into high-quality JPG images', 'Every page is exported as an individual JPG image file, packaged into a ZIP archive for multi-page documents.', STEPS, 'Extract images from PDF documents or convert pages into shareable JPG picture files.'),
  P('from-png', 'pdf-to-png', 'PDF to PNG', 'convert PDF pages into lossless PNG images', 'High-detail rendering exports each page into crisp PNG image format.', STEPS, 'Convert PDF pages into transparent or high-clarity PNG images for web use or design work.'),
  P('to-docx', 'word-to-pdf', 'Word to PDF', 'convert Microsoft Word (.docx) documents into professional PDFs', 'Upload your Word document and convert it instantly into a standardized PDF file.', STEPS, 'Transform Word documents into universal PDF format while maintaining typography and structure.'),
  P('to-xlsx', 'excel-to-pdf', 'Excel to PDF', 'convert Excel spreadsheets (.xlsx, .xls, .csv) into clean PDF tables', 'Spreadsheets and CSV data are formatted into neat, printable PDF tables.', STEPS, 'Export spreadsheets and tabular data into shareable PDF reports.'),
  P('to-pptx', 'powerpoint-to-pdf', 'PowerPoint to PDF', 'convert PowerPoint (.pptx) presentations into PDF documents', 'Slide text and layout are compiled into a sequential PDF document.', STEPS, 'Convert PowerPoint slide decks into universal PDF files for easy viewing.'),
  P('to-image', 'jpg-to-pdf', 'JPG to PDF', 'combine multiple JPG, PNG, or WebP images into a single PDF', 'Order your images and compile them into a unified PDF document.', STEPS, 'Turn photo collections, receipts, or scanned pictures into a single organized PDF file.')
]

export const pageMeta = p => ({
  title: `${p.name} Online – Free, Secure & No Login | ${SITE_NAME}`,
  description: `Easily ${p.what}. 100% free, no sign-up, and processed securely in your browser without server uploads.`,
  h1: `${p.name} Online`,
  intro: `${p.longDesc || `Use this free online tool to ${p.what}. It runs 100% client-side in your browser, ensuring maximum privacy and speed.`}`,
  steps: p.steps || STEPS,
  faq: [
    [`Is ${p.name} completely free to use?`, 'Yes! There are no hidden fees, subscriptions, watermarks, or sign-up requirements.'],
    ['Are my files uploaded or stored on any server?', 'No. All processing happens locally in your web browser using client-side JavaScript. Your confidential files never leave your device.'],
    [`How do I use the ${p.name} tool?`, p.note],
    ['Do I need to install any software or plugins?', 'No installation is required. This tool works directly in Google Chrome, Safari, Firefox, and Edge.'],
    ['Is there a file size limit?', 'Since processing happens on your device, you can process large PDF files limited only by your browser memory and device performance.']
  ]
})

export function jsonLd(p, url) {
  if (!p) return { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url }
  const m = pageMeta(p)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebApplication', name: p.name, url, description: m.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      { '@type': 'FAQPage', mainEntity: m.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
    ]
  }
}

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
  if (!p) return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: SITE_NAME, url },
      { '@type': 'FAQPage', mainEntity: HOME_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
    ]
  }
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

// ---------------------------------------------------------------------------
// Info pages (About, Contact, Privacy, Terms) + home page content.
// Contact email: yahan apna email likhen (e.g. 'support@yourdomain.com'); khali ho to sirf GitHub link dikhega.
export const CONTACT_EMAIL = ''
export const GITHUB_URL = 'https://github.com/sunilahmed1994/pdf-editor'
export const UPDATED = 'December 9, 2026'

const contactLinks = [
  ...(CONTACT_EMAIL ? [[`Email us at ${CONTACT_EMAIL}`, `mailto:${CONTACT_EMAIL}`]] : []),
  ['Report a problem or request a feature on GitHub', `${GITHUB_URL}/issues`]
]

// Section format: { h: heading, p: [paragraphs], ul: [bullets], links: [[label, href]] }
export const HOME_SECTIONS = [
  {
    h: 'What can you do on this website?',
    p: ['PDF Editor is a complete online toolkit for working with PDF files. Everything below is free, needs no account, and runs directly in your web browser, so you can open a file, make your changes and download the result in seconds.'],
    ul: [
      'Edit PDF: add new text boxes, insert images or signatures, click on existing text to change or delete it, drag and resize objects, and use undo and redo until the page looks right.',
      'Organize PDF: merge several PDFs into one, split a PDF into single pages or custom page ranges, remove unwanted pages, extract only the pages you need, and rotate pages that are upside down or sideways.',
      'Finish your document: add page numbers, stamp a text watermark such as CONFIDENTIAL or DRAFT, and crop the margins of your pages.',
      'Convert from PDF: turn a PDF into an editable Word document, an Excel spreadsheet, a PowerPoint presentation, or high-quality JPG and PNG images.',
      'Convert to PDF: create a PDF from a Word document, an Excel or CSV file, a PowerPoint presentation, or one or more images.'
    ]
  },
  {
    h: 'Why use PDF Editor?',
    ul: [
      'Free and simple: no sign-up, no subscription, no watermark on your files.',
      'Private by design: your files are processed on your own device and are never uploaded to our servers.',
      'Fast: because nothing is uploaded or downloaded for processing, most tasks finish in a few seconds.',
      'Works everywhere: use it in Chrome, Edge, Firefox or Safari on Windows, macOS, Linux, Android or iOS, with nothing to install.',
      'All in one place: edit, organize and convert PDFs without switching between different websites.'
    ]
  },
  {
    h: 'How it works',
    p: ['Pick a tool from the list above, choose your file, adjust the options if there are any, and download the result. When you close the page, your files are gone from the browser, because we never store them.']
  }
]

export const HOME_FAQ = [
  ['Is PDF Editor really free?', 'Yes. All tools on this website are free to use, with no hidden fees, no account and no watermark added to your documents.'],
  ['Are my files safe?', 'Your files are processed inside your browser and are not uploaded to any server, so nobody else can see them. Read our Privacy Policy for details.'],
  ['Can I edit the existing text in a PDF?', 'Yes. Open the Edit PDF tool, turn on Edit existing text, and click the text you want to change or delete. You can also add new text and images anywhere on the page.'],
  ['Which formats can I convert?', 'You can convert PDF to Word, Excel, PowerPoint, JPG and PNG, and you can convert Word, Excel, PowerPoint and image files to PDF.'],
  ['Do I need to install anything?', 'No. PDF Editor works in any modern web browser on desktop and mobile devices.']
]

export const INFO = [
  {
    slug: 'about-us', name: 'About Us', type: 'AboutPage',
    title: 'About Us | PDF Editor – Free Online PDF Tools',
    description: 'Learn about PDF Editor, a free and private browser-based toolkit to edit, merge, split and convert PDF files without sign-up.',
    h1: 'About PDF Editor',
    intro: 'PDF Editor is a free online toolkit that lets anyone edit, organize and convert PDF files directly in the browser, with no account, no installation and no uploads.',
    sections: [
      { h: 'Our mission', p: [
        'PDFs are everywhere: contracts, invoices, forms, reports, study material and more. Yet changing a simple line of text, merging two files or converting a PDF to Word often means installing heavy software, paying for a subscription or uploading private documents to a stranger\'s server.',
        'We built PDF Editor to make these everyday jobs quick, free and private. Our goal is simple: open the website, do your task, download your file, and move on.'
      ] },
      { h: 'What we offer', ul: [
        'A PDF editor to add text and images and to change or delete existing text.',
        'Page tools to merge, split, remove, extract and rotate pages, add page numbers, add watermarks and crop pages.',
        'Converters between PDF and Word, Excel, PowerPoint, JPG and PNG.',
        'Everything available without registration, on desktop and mobile.'
      ] },
      { h: 'Privacy comes first', p: [
        'Our tools run inside your web browser. When you open a file, it stays on your device and is processed locally with JavaScript. We do not upload, store or read your documents. You can read more on our Privacy Policy page.'
      ] },
      { h: 'Who uses PDF Editor?', p: [
        'Students preparing assignments, employees handling reports and invoices, freelancers sending contracts, job seekers updating resumes, and small business owners who need a quick fix without buying expensive software.'
      ] },
      { h: 'We keep improving', p: [
        'We regularly add new tools and improve the quality of existing ones, especially conversions. If something does not work as you expect, or you have an idea for a new feature, please tell us on the Contact Us page. Your feedback directly shapes what we build next.'
      ] }
    ]
  },
  {
    slug: 'contact-us', name: 'Contact Us', type: 'ContactPage',
    title: 'Contact Us | PDF Editor',
    description: 'Contact the PDF Editor team to report a problem, suggest a feature, ask a question about privacy or get help with a tool.',
    h1: 'Contact Us',
    intro: 'Have a question, found a problem, or want a new tool? We would love to hear from you.',
    sections: [
      { h: 'Get in touch', p: ['You can reach us using any of the options below. We read every message and reply as soon as we can.'], links: contactLinks },
      { h: 'When reporting a problem, please include', ul: [
        'The name of the tool you were using (for example, PDF to Word).',
        'What you expected to happen and what happened instead.',
        'Your browser and device (for example, Chrome on Windows).',
        'The approximate size and type of the file. Please do not send confidential documents.'
      ] },
      { h: 'Common questions', p: [
        'Because your files are processed in your browser and never uploaded, we cannot see, recover or restore any document you worked on. If a result looks wrong, try the tool again or use a different output option, and let us know so we can improve it.',
        'For feature requests, partnership ideas or privacy-related questions, use the same contact options above and mention the topic at the start of your message.'
      ] }
    ]
  },
  {
    slug: 'privacy-policy', name: 'Privacy Policy', type: 'WebPage',
    title: 'Privacy Policy | PDF Editor',
    description: 'Read the PDF Editor privacy policy. Your files are processed in your browser and are never uploaded to our servers.',
    h1: 'Privacy Policy',
    intro: `Last updated: ${UPDATED}. This policy explains what information PDF Editor ("we", "us", "our") handles when you use this website, and how we protect your privacy.`,
    sections: [
      { h: '1. Overview', p: [
        'Your privacy matters to us. PDF Editor is designed so that you can use all of its tools without creating an account and without sending your documents to us.'
      ] },
      { h: '2. Your files', p: [
        'All PDF editing, organizing and conversion features run locally in your web browser. The files you select are read by your browser, processed on your own device, and the result is created on your device for you to download.',
        'We do not upload your files to our servers, we do not store them, and we cannot access them. When you close or refresh the page, the files and edits held in your browser memory are discarded.'
      ] },
      { h: '3. Information we collect', p: [
        'We do not ask you to register, and we do not collect your name, email address, phone number or any other personal details through the tools.',
        'Like most websites, our hosting provider may automatically record standard technical information when you visit, such as your IP address, browser type, device type, pages requested and the date and time of the request. This information is used to deliver the website, keep it secure and understand basic usage.',
        'If you contact us by email or through GitHub, we receive the information you choose to send, such as your email address and message, and we use it only to respond to you.'
      ] },
      { h: '4. Cookies and similar technologies', p: [
        'PDF Editor does not require cookies to work and does not use cookies to track you or to log you in. If we add analytics or advertising in the future, we will update this policy to explain which cookies are used and why, and where required we will ask for your consent.'
      ] },
      { h: '5. Third-party services', p: [
        'The website is delivered through third-party infrastructure providers for hosting and DNS. These providers may process technical data such as IP addresses as part of delivering the website, under their own privacy policies. Search engines may also crawl and index our public pages.',
        'Our pages may link to other websites, such as GitHub. We are not responsible for the privacy practices of those websites.'
      ] },
      { h: '6. Data security', p: [
        'Because your documents never leave your device, they are not exposed to us or to other users through our service. The website is served over HTTPS. Still, no method of transmission or storage is completely secure, and you remain responsible for keeping your own device and browser safe.'
      ] },
      { h: '7. Children\'s privacy', p: [
        'PDF Editor is a general-purpose tool and is not directed at children under 13. We do not knowingly collect personal information from children.'
      ] },
      { h: '8. Your rights', p: [
        'Depending on where you live, you may have rights to access, correct or delete personal data that a service holds about you. Since we do not collect personal data through the tools, there is generally nothing to access or delete. If you have contacted us and want your message removed, or you have any other privacy request, please reach out using the Contact Us page.'
      ] },
      { h: '9. Changes to this policy', p: [
        'We may update this policy from time to time. The "Last updated" date at the top shows when it was last changed. Continued use of the website after an update means you accept the revised policy.'
      ] },
      { h: '10. Contact us', p: [
        'If you have questions about this Privacy Policy, please visit our Contact Us page.'
      ] }
    ]
  },
  {
    slug: 'terms-of-service', name: 'Terms of Service', type: 'WebPage',
    title: 'Terms of Service | PDF Editor',
    description: 'Read the terms and conditions for using PDF Editor, the free online tool to edit, organize and convert PDF files.',
    h1: 'Terms of Service',
    intro: `Last updated: ${UPDATED}. Please read these terms carefully before using PDF Editor.`,
    sections: [
      { h: '1. Acceptance of terms', p: [
        'By accessing or using this website, you agree to these Terms of Service. If you do not agree, please do not use the website.'
      ] },
      { h: '2. The service', p: [
        'PDF Editor provides free online tools to edit, organize and convert PDF and related files. The tools run in your web browser. No account is required.'
      ] },
      { h: '3. Acceptable use', p: ['You agree to use the service only for lawful purposes. You must not:'], ul: [
        'Process files that you do not have the right to use or modify.',
        'Use the service to infringe the intellectual property, privacy or other rights of others.',
        'Attempt to disrupt, overload, reverse engineer or gain unauthorized access to the website or its infrastructure.',
        'Use automated tools to place excessive load on the website.'
      ] },
      { h: '4. Your files and content', p: [
        'You keep full ownership of the files you open with our tools. Files are processed on your device and are not uploaded to us, so we do not claim any rights in them. You are responsible for the content you process and for having the right to use it.'
      ] },
      { h: '5. Accuracy of results', p: [
        'File conversion between formats such as PDF, Word, Excel and PowerPoint is complex, and the output may differ from the original in layout, fonts, spacing or formatting. Always review the result before relying on it, and keep a copy of your original file.'
      ] },
      { h: '6. Intellectual property', p: [
        'The website design, text, logos and code, excluding open-source components that carry their own licenses, belong to PDF Editor or its licensors. You may not copy or redistribute them without permission.'
      ] },
      { h: '7. Disclaimer of warranties', p: [
        'The service is provided "as is" and "as available", without warranties of any kind, whether express or implied, including fitness for a particular purpose, accuracy or uninterrupted availability.'
      ] },
      { h: '8. Limitation of liability', p: [
        'To the maximum extent permitted by law, PDF Editor and its owners will not be liable for any indirect, incidental or consequential damages, or for any loss of data, profits or business, arising from your use of or inability to use the service.'
      ] },
      { h: '9. Third-party links', p: [
        'The website may contain links to third-party sites. We do not control them and are not responsible for their content or practices.'
      ] },
      { h: '10. Changes and availability', p: [
        'We may change, suspend or discontinue any part of the service at any time, and we may update these terms. The "Last updated" date shows the latest revision, and continued use of the website means you accept the updated terms.'
      ] },
      { h: '11. Contact', p: [
        'For any questions about these terms, please visit our Contact Us page.'
      ] }
    ]
  }
]

export const infoJsonLd = (p, url) => ({
  '@context': 'https://schema.org',
  '@type': p.type,
  name: p.h1,
  url,
  description: p.description,
  isPartOf: { '@type': 'WebSite', name: SITE_NAME }
})

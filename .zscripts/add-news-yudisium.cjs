/* eslint-disable @typescript-eslint/no-require-imports -- Node content import. */
const { request } = require('@playwright/test')
const fs = require('node:fs')
process.loadEnvFile('.env')
const base = process.env.TEST_BASE_URL || 'http://localhost:3000'
const entries = [{
 file: '844918147_4720128318311638_8280110352808559067_n.jpg',
 title: 'Yudisium FKIP Universitas Pasifik Morotai',
 slug: 'yudisium-fkip-universitas-pasifik-morotai-2026',
 category: 'kabar-fakultas',
 excerpt: 'Dokumentasi kegiatan yudisium Fakultas Keguruan dan Ilmu Pendidikan (FKIP) Universitas Pasifik Morotai bersama peserta yudisium dan civitas akademika.',
 content: '<p>Fakultas Keguruan dan Ilmu Pendidikan (FKIP) <strong>Universitas Pasifik Morotai</strong> menyelenggarakan kegiatan <strong>yudisium</strong>.</p><p>Foto dokumentasi kegiatan memperlihatkan peserta yudisium bersama civitas akademika FKIP dalam sesi foto bersama. Para peserta mengenakan selempang bertuliskan nama dan gelar akademik.</p><p>Yudisium merupakan bagian dari proses akademik untuk menetapkan kelulusan mahasiswa setelah memenuhi persyaratan yang berlaku.</p><p>Selamat kepada para peserta yudisium FKIP Universitas Pasifik Morotai. Semoga ilmu yang diperoleh dapat menjadi bekal untuk berkarya dan berkontribusi di bidang pendidikan serta kehidupan masyarakat.</p>',
}]

async function main() {
  const requestedSlug = process.argv[2]
  const selected = requestedSlug ? entries.filter(entry => entry.slug === requestedSlug) : entries
  if (!selected.length) throw new Error('Unknown article slug')
  const context = await request.newContext({ baseURL: base, timeout: 120000, extraHTTPHeaders: { Origin: base } })
  const receipt = '.zscripts/news-yudisium-receipt.json'
  const results = requestedSlug && fs.existsSync(receipt) ? JSON.parse(fs.readFileSync(receipt, 'utf8')).filter(item => !item.url.endsWith('/' + requestedSlug)) : []
  try {
    const login = await context.post('/api/auth/login', { data: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD } })
    if (!login.ok()) throw new Error(`Login failed: ${login.status()}`)
    for (const entry of selected) {
      const response = await context.get(`/api/admin/news?q=${encodeURIComponent(entry.slug)}`)
      if (!response.ok()) throw new Error(`Duplicate check failed: ${response.status()}`)
      const existing = (await response.json()).items.find(item => item.slug === entry.slug)
      if (existing) {
        if (existing.status !== 'published') throw new Error(`Existing article is ${existing.status}: ${entry.slug}`)
        results.push({ id: existing.id, title: existing.title, category: existing.category, url: `${base}/berita/${existing.slug}`, existing: true })
      } else {
        const media = await context.get(`/api/admin/media?q=${encodeURIComponent(entry.file)}`)
        if (!media.ok()) throw new Error(`Media lookup failed: ${media.status()}`)
        let asset = (await media.json()).items.find(item => item.name === entry.file)
        if (!asset) {
          const upload = await context.post('/api/upload', { multipart: { file: { name: entry.file, mimeType: 'image/jpeg', buffer: fs.readFileSync(`C:/Users/asus/Downloads/${entry.file}`) } } })
          asset = await upload.json()
          if (!upload.ok() || !asset.url) throw new Error(`Upload failed: ${upload.status()} ${asset.error || ''}`)
        }
        const poster = `<h2>Dokumentasi Yudisium FKIP</h2><p><img src="${asset.url}" alt="${entry.title}" /></p>`
        const { file, ...data } = entry
        const created = await context.post('/api/admin/news', { data: { ...data, content: entry.content + poster, imageUrl: asset.url, authorName: 'Universitas Pasifik Morotai', publishedDate: new Date().toISOString(), isFeatured: false, status: 'published' } })
        const record = await created.json()
        if (!created.ok()) throw new Error(`Create failed: ${created.status()} ${JSON.stringify(record)}`)
        results.push({ id: record.id, title: record.title, category: record.category, url: `${base}/berita/${record.slug}`, imageUrl: record.imageUrl })
      }
      fs.writeFileSync(receipt, JSON.stringify(results, null, 2))
      console.log('Published:', results.at(-1).title, '|', results.at(-1).category)
    }
    for (const item of results) {
      const page = await context.get(item.url)
      const html = await page.text()
      if (page.status() !== 200 || !html.includes(item.title)) throw new Error(`Public verification failed: ${item.url}`)
      console.log('Verified:', item.url)
    }
  } finally { await context.dispose() }
}
main().catch(error => { console.error(error); process.exitCode = 1 })

import Link from 'next/link'
import { ArrowRight, BookOpen, GraduationCap, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: GraduationCap,
    title: 'Pendidikan Berkualitas',
    description: 'Kenali program dan informasi akademik Universitas Pasifik.',
  },
  {
    icon: BookOpen,
    title: 'Fasilitas Kampus',
    description: 'Lihat fasilitas yang mendukung kegiatan belajar di kampus.',
  },
  {
    icon: Users,
    title: 'Kehidupan Kampus',
    description: 'Ikuti berita, kegiatan, dan pencapaian sivitas akademika.',
  },
]

const admissionPaths = [
  { name: 'SNBP', desc: 'Seleksi Nasional Berbasis Prestasi' },
  { name: 'SNBT', desc: 'Seleksi Nasional Berbasis Tes' },
  { name: 'SIMAK UP', desc: 'Seleksi Mandiri Universitas Pasifik' },
  { name: 'Pascasarjana', desc: 'Program Pascasarjana' },
]

export default function CTASection() {
  return (
    <section className="border-t-4 border-[#b78a36] bg-unipas-primary py-14 text-white md:py-16">
      <div className="site-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wide text-white/75">Penerimaan Mahasiswa</p>
          <h2 className="section-title text-white">
            Siap Bergabung dengan Keluarga Unipas?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Temukan informasi penerimaan dan jalur pendaftaran Universitas Pasifik Morotai.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-7 bg-white text-unipas-primary hover:bg-slate-100"
          >
            <Link href="/penerimaan">
              Informasi Penerimaan
              <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mb-12 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-lg border border-white/20 p-5">
              <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-[#f3d28b]" />
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{description}</p>
            </article>
          ))}
        </div>

        <div>
          <p className="mb-4 text-center text-sm text-white/75">
            Pilih jalur pendaftaran yang sesuai
          </p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {admissionPaths.map((path) => (
              <Link
                key={path.name}
                href="/penerimaan"
                className="rounded-lg border border-white/20 px-4 py-4 text-center hover:bg-white/10 focus-visible:outline-white"
              >
                <span className="block font-semibold">{path.name}</span>
                <span className="mt-1 block text-xs leading-relaxed text-white/70">{path.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

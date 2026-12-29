import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Calendar } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-unipas-primary text-white min-h-[400px]">
      <div className="site-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About Unipas */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo-unipas.jpeg"
                alt="Universitas Pasifik Morotai"
                width={48}
                height={48}
                className="rounded-lg object-cover"
              />
              <div>
                <h3 className="text-lg font-bold">Universitas Pasifik Morotai</h3>
                <p className="text-xs text-gray-300">Kampus Maritim, Kampus Unggul</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Universitas Pasifik Morotai adalah universitas modern yang berdedikasi untuk 
              mencerdaskan kehidupan bangsa dengan fokus pada maritim dan teknologi.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Tautan Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/fakultas" className="text-gray-300 hover:text-white transition-colors">
                  Fakultas
                </Link>
              </li>
              <li>
                <Link href="/program-studi" className="text-gray-300 hover:text-white transition-colors">
                  Program Studi
                </Link>
              </li>
              <li>
                <Link href="/penerimaan" className="text-gray-300 hover:text-white transition-colors">
                  Penerimaan Mahasiswa Baru
                </Link>
              </li>
              <li>
                <Link href="/berita" className="text-gray-300 hover:text-white transition-colors">
                  Berita & Informasi
                </Link>
              </li>
              <li>
                <Link href="/penelitian" className="text-gray-300 hover:text-white transition-colors">
                  Penelitian
                </Link>
              </li>
              <li>
                <Link href="/fasilitas" className="text-gray-300 hover:text-white transition-colors">
                  Fasilitas
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Kontak Kami</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-unipas-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Kampus Morotai</p>
<p className="text-gray-200">Jln. A. Sudirman, Lemonade, Daruba, Morotai Selatan.</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-unipas-accent shrink-0" />
                <a href="tel:+628123456789" className="hover:text-unipas-accent">
                  +62 812-3456-789
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-unipas-accent shrink-0" />
                <span>unipasmorotai@univpasifik.ac.id</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media & Newsletter */}
          <div>
<h3 className="text-lg font-bold mb-4 text-white">Ikuti Kami</h3>
            <div className="flex gap-3 mb-6">
              <a
                href="https://www.facebook.com/profile.php?id=100081666237626&locale=id_ID"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-unipas-accent hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/universitas_pasifik?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-unipas-accent hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.youtube.com/@universitaspasifikmorotai8924"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-unipas-accent hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="site-container py-4">
<div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-200">
            <p>© {new Date().getFullYear()} Universitas Pasifik Morotai. Hak Cipta Dilindungi.</p>
            <div className="flex gap-6 flex-wrap">
<Link href="/login" className="text-gray-200 hover:text-white transition-colors">
                Login Admin
              </Link>
<Link href="/privasi" className="text-gray-200 hover:text-white transition-colors">
                Kebijakan Privasi
              </Link>
<Link href="/syarat" className="text-gray-200 hover:text-white transition-colors">
                Syarat & Ketentuan
              </Link>
<Link href="/sitemaps" className="text-gray-200 hover:text-white transition-colors">
                Peta Situs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Shield, 
  CheckCircle, 
  Lock,
  Eye,
  Database,
  FileText,
  AlertCircle,
  UserCheck,
  Clock
} from 'lucide-react'

export default function PrivacyPage() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const sections = [
    {
      id: 'introduction',
      title: 'Pendahuluan',
      icon: <FileText className="w-6 h-6" />,
      content: [
        'PT MUTIARA NIAGA ABADI ("kami", "perusahaan") sangat menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi pribadi Anda ketika Anda menggunakan website kami.',
        'Kebijakan Privasi ini disusun sesuai dengan standar internasional Perlindungan Data Umum (GDPR) dan peraturan perlindungan data yang berlaku di Indonesia.'
      ]
    },
    {
      id: 'data-collection',
      title: 'Pengumpulan Data',
      icon: <Database className="w-6 h-6" />,
      content: [
        'Kami mengumpulkan berbagai jenis informasi untuk menyediakan layanan terbaik kepada Anda:',
        '',
        '**Data Pribadi yang Anda Berikan:**',
        '• Nama lengkap dan informasi kontak (email, telepon)',
        '• Informasi perusahaan dan jabatan',
        '• Alamat fisik dan alamat pengiriman',
        '• Informasi pembayaran dan faktur',
        '• Riwayat komunikasi dengan kami',
        '',
        '**Data yang Dikumpulkan Secara Otomatis:**',
        '• Alamat IP dan informasi geografis',
        '• Informasi perangkat dan browser',
        '• Data penggunaan website (halaman yang dikunjungi, waktu kunjungan)',
        '• Cookie dan data pelacakan lainnya',
        '• Informasi analitik dan performa'
      ]
    },
    {
      id: 'data-usage',
      title: 'Penggunaan Data',
      icon: <Eye className="w-6 h-6" />,
      content: [
        'Kami menggunakan data pribadi Anda untuk tujuan berikut:',
        '',
        '**Penyediaan Layanan:**',
        '• Memproses permintaan dan pesanan Anda',
        '• Menyediakan layanan konsultasi dan dukungan',
        '• Mengelola hubungan bisnis dengan Anda',
        '',
        '**Komunikasi:**',
        '• Mengirim informasi tentang layanan kami',
        '• Memberikan update dan newsletter (dengan persetujuan Anda)',
        '• Merespons pertanyaan dan permintaan dukungan',
        '',
        '**Peningkatan Layanan:**',
        '• Analisis untuk meningkatkan website dan layanan',
        '• Penelitian dan pengembangan produk baru',
        '• Personalisasi pengalaman pengguna'
      ]
    },
    {
      id: 'data-protection',
      title: 'Perlindungan Data',
      icon: <Lock className="w-6 h-6" />,
      content: [
        'Kami mengimplementasikan berbagai langkah keamanan untuk melindungi data pribadi Anda:',
        '',
        '**Keamanan Teknis:**',
        '• Enkripsi data selama transmisi dan penyimpanan',
        '• Firewall dan sistem deteksi intrusi',
        '• Akses terbatas ke data pribadi',
        '• Backup data yang aman dan terenkripsi',
        '',
        '**Keamanan Organisasi:**',
        '• Pelatihan staf tentang perlindungan data',
        '• Kebijakan akses data berbasis peran',
        '• Audit keamanan rutin',
        '• Protokol respons insiden'
      ]
    },
    {
      id: 'data-sharing',
      title: 'Pembagian Data',
      icon: <UserCheck className="w-6 h-6" />,
      content: [
        'Kami tidak menjual data pribadi Anda kepada pihak ketiga. Kami hanya membagi data Anda dalam kondisi berikut:',
        '',
        '**Pihak Ketiga Tepercaya:**',
        '• Penyedia layanan pembayaran',
        '• Platform pengiriman dan logistik',
        '• Penyedia layanan hosting dan keamanan',
        '• Mitra bisnis dengan persetujuan eksplisit Anda',
        '',
        '**Kewajiban Hukum:**',
        '• Sesuai dengan perintah pengadilan atau hukum',
        '• Untuk melindungi hak, properti, atau keselamatan kami',
        '• Untuk mencegah penipuan atau aktivitas ilegal'
      ]
    },
    {
      id: 'user-rights',
      title: 'Hak Pengguna',
      icon: <CheckCircle className="w-6 h-6" />,
      content: [
        'Sebagai pemilik data, Anda memiliki hak berikut sesuai GDPR:',
        '',
        '**Hak Akses:** Anda dapat meminta salinan data pribadi yang kami simpan tentang Anda.',
        '',
        '**Hak Koreksi:** Anda dapat memperbaiki data pribadi yang tidak akurat atau tidak lengkap.',
        '',
        '**Hak Penghapusan:** Anda dapat meminta penghapusan data pribadi Anda dalam kondisi tertentu.',
        '',
        '**Hak Pembatasan:** Anda dapat membatasi pemrosesan data pribadi Anda.',
        '',
        '**Hak Portabilitas:** Anda dapat meminta transfer data pribadi Anda kepada pihak ketiga.',
        '',
        '**Hak Penolakan:** Anda dapat menolak pemrosesan data pribadi Anda untuk tujuan pemasaran.',
        '',
        '**Untuk menggunakan hak ini, silakan hubungi kami melalui: info@mutiaraniagaabadi.com**'
      ]
    },
    {
      id: 'cookies',
      title: 'Kebijakan Cookie',
      icon: <Clock className="w-6 h-6" />,
      content: [
        'Website kami menggunakan cookie untuk meningkatkan pengalaman pengguna:',
        '',
        '**Cookie Esensial:** Diperlukan untuk fungsi dasar website.',
        '',
        '**Cookie Performa:** Membantu kami memahami cara pengguna menggunakan website.',
        '',
        '**Cookie Fungsionalitas:** Mengingat preferensi dan pengaturan Anda.',
        '',
        '**Cookie Pemasaran:** Digunakan untuk menampilkan iklan yang relevan.',
        '',
        'Anda dapat mengelola preferensi cookie melalui pengaturan browser Anda.'
      ]
    },
    {
      id: 'international',
      title: 'Transfer Data Internasional',
      icon: <AlertCircle className="w-6 h-6" />,
      content: [
        'Data pribadi Anda dapat ditransfer ke dan diproses di negara lain selain negara tempat Anda tinggal. Kami memastikan transfer data ini dilakukan dengan:',
        '',
        '• Perlindungan keamanan yang memadai',
        '• Kepatuhan terhadap peraturan transfer data internasional',
        '• Kontrak transfer data standar dengan pihak ketiga',
        '• Audit kepatuhan rutin'
      ]
    },
    {
      id: 'retention',
      title: 'Penyimpanan Data',
      icon: <Clock className="w-6 h-6" />,
      content: [
        'Kami menyimpan data pribadi Anda hanya selama diperlukan untuk tujuan yang dikumpulkan:',
        '',
        '• Data akun pelanggan: Selama hubungan bisnis aktif',
        '• Data transaksi: 7 tahun untuk keperluan akuntansi',
        '• Data pemasaran: Hingga Anda menarik persetujuan',
        '• Data analitik: 24 bulan dengan anonimisasi berkala',
        '',
        'Setelah periode penyimpanan berakhir, data akan dihapus atau dianonimkan secara aman.'
      ]
    },
    {
      id: 'children',
      title: 'Perlindungan Anak',
      icon: <Shield className="w-6 h-6" />,
      content: [
        'Website kami tidak ditujukan untuk anak di bawah 18 tahun. Kami tidak sengaja mengumpulkan informasi pribadi dari anak di bawah usia hukum. Jika kami mengetahui telah mengumpulkan data dari anak di bawah usia hukum, kami akan segera menghapus data tersebut.'
      ]
    },
    {
      id: 'changes',
      title: 'Perubahan Kebijakan',
      icon: <FileText className="w-6 h-6" />,
      content: [
        'Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan diberitahukan melalui:',
        '',
        '• Pemberitahuan di website kami',
        '• Email kepada pengguna terdaftar',
        '• Pemberitahuan langsung untuk perubahan material',
        '',
        'Penggunaan terus-menerus website Anda setelah perubahan berarti Anda menerima kebijakan yang diperbarui.'
      ]
    }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="font-bold text-xl text-gray-900">PT MUTIARA NIAGA ABADI</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-gray-700 hover:text-blue-900 transition-colors">Beranda</a>
              <a href="/about" className="text-gray-700 hover:text-blue-900 transition-colors">Tentang Kami</a>
              <a href="/services" className="text-gray-700 hover:text-blue-900 transition-colors">Layanan</a>
              <a href="/portfolio" className="text-gray-700 hover:text-blue-900 transition-colors">Portfolio</a>
              <a href="/contact" className="text-gray-700 hover:text-blue-900 transition-colors">Kontak</a>
              <Button className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white">
                Hubungi Kami
              </Button>
            </nav>

            <a href="/" className="flex items-center space-x-2 text-blue-900 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Kembali</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-blue-100 text-blue-900">Kebijakan Privasi</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Perlindungan Data
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                {" "}Privasi Anda
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Kebijakan Privasi ini menjelaskan bagaimana PT MUTIARA NIAGA ABADI 
              melindungi data pribadi Anda sesuai standar internasional GDPR.
            </p>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 bg-yellow-50 border-y border-yellow-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-700">
              <strong>Terakhir Diperbarui:</strong> 1 Januari 2024 | 
              <strong> Versi:</strong> 2.0 | 
              <strong> Berlaku:</strong> 1 Januari 2024
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-8 bg-white sticky top-16 z-40 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-2 justify-center">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  variant="outline"
                  size="sm"
                  onClick={() => scrollToSection(section.id)}
                  className="text-sm hover:bg-blue-50 hover:border-blue-900 hover:text-blue-900"
                >
                  {section.icon}
                  <span className="ml-2">{section.title}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {sections.map((section, index) => (
              <Card key={section.id} id={section.id} className="border-0 shadow-lg mb-8">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center mr-4 text-white">
                      {section.icon}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {section.title}
                    </h2>
                  </div>
                  
                  <div className="prose prose-lg max-w-none">
                    {section.content.map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-gray-600 leading-relaxed mb-4">
                        {paragraph.startsWith('**') && paragraph.endsWith('**') ? (
                          <strong>{paragraph.slice(2, -2)}</strong>
                        ) : paragraph.startsWith('•') ? (
                          <span className="block ml-4">{paragraph}</span>
                        ) : (
                          paragraph
                        )}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Contact Information */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-900 to-blue-700 text-white">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6">Hubungi Kami untuk Privasi Data</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-2">Email Privasi</h3>
                    <p className="text-blue-100">privacy@mutiaraniagaabadi.com</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Telepon</h3>
                    <p className="text-blue-100">+62 878-5534-0727</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Alamat</h3>
                    <p className="text-blue-100">
                      Kompleks pertokon pasar shopping centre Blok D No.04<br />
                      Bengkong Laut, Batam 29458
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Jam Operasional</h3>
                    <p className="text-blue-100">
                      Senin - Jumat: 09:00 - 18:00<br />
                      Sabtu: 09:00 - 15:00
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-blue-800">
                  <p className="text-blue-100">
                    <strong>Perwakilan Perlindungan Data (DPO):</strong> 
                    Tim privasi kami siap membantu dengan pertanyaan atau permintaan terkait data pribadi Anda.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 bg-white border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Pertanyaan Tentang Privasi Anda?
            </h3>
            <p className="text-gray-600 mb-6">
              Jika Anda memiliki pertanyaan tentang Kebijakan Privasi kami atau cara kami menangani data pribadi Anda, jangan ragu untuk menghubungi kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white"
                href="/contact"
              >
                Hubungi Tim Privasi
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
                href="/terms"
              >
                Lihat Syarat & Ketentuan
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
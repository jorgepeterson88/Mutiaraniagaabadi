'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  Shield,
  Users,
  Scale,
  Gavel,
  Clock,
  Ban,
  Info
} from 'lucide-react'

export default function TermsPage() {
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
        'Syarat dan Ketentuan ini ("Syarat") mengatur penggunaan website dan layanan yang disediakan oleh PT MUTIARA NIAGA ABADI ("kami", "perusahaan", "PT MNA").',
        '',
        'Dengan mengakses atau menggunakan website kami, Anda setuju untuk terikat oleh Syarat ini. Jika Anda tidak setuju dengan bagian mana pun dari Syarat ini, Anda tidak boleh mengakses atau menggunakan website kami.',
        '',
        'Website ini dimiliki dan dioperasikan oleh PT MUTIARA NIAGA ABADI, sebuah perusahaan yang bergerak di bidang E-Commerce, Pemasaran, Produksi, dan Jasa.'
      ]
    },
    {
      id: 'definitions',
      title: 'Definisi',
      icon: <Info className="w-6 h-6" />,
      content: [
        'Dalam Syarat ini, istilah-istilah berikut memiliki makna sebagai berikut:',
        '',
        '**"Website"** merujuk pada website PT MUTIARA NIAGA ABADI di alamat www.mutiaraniagaabadi.com dan semua subdomainnya.',
        '',
        '**"Layanan"** merujuk pada semua layanan yang disediakan oleh PT MNA, termasuk tetapi tidak terbatas pada E-Commerce, Pemasaran Digital, Produksi, Jasa Konsultasi, dan Logistik.',
        '',
        '**"Pengguna"** merujuk pada individu atau entitas yang mengakses atau menggunakan Website dan/atau Layanan kami.',
        '',
        '**"Klien"** merujuk pada Pengguna yang telah melakukan perjanjian kontrak dengan PT MNA untuk penggunaan Layanan.',
        '',
        '**"Konten"** merujuk pada semua materi, informasi, data, dan konten yang tersedia di Website, termasuk teks, gambar, video, dan materi lainnya.'
      ]
    },
    {
      id: 'use-of-website',
      title: 'Penggunaan Website',
      icon: <Users className="w-6 h-6" />,
      content: [
        '**Kewajiban Pengguna:**',
        '• Anda harus berusia minimal 18 tahun atau memiliki izin orang tua/wali untuk menggunakan Website ini.',
        '• Anda bertanggung jawab untuk menjaga kerahasiaan informasi login Anda.',
        '• Anda setuju untuk tidak menggunakan Website untuk tujuan ilegal atau tidak sah.',
        '• Anda tidak akan mencoba membahayakan, menonaktifkan, atau mengganggu operasi Website.',
        '',
        '**Larangan:**',
        '• Menggunakan Website untuk penipuan atau aktivitas penipuan lainnya.',
        '• Mengunggah virus, malware, atau kode berbahaya lainnya.',
        '• Melakukan scraping, data mining, atau ekstraksi data otomatis.',
        '• Mencoba mendapatkan akses tidak sah ke sistem kami.',
        '• Menggunakan Website untuk mengirim spam atau komunikasi tidak diinginkan.'
      ]
    },
    {
      id: 'intellectual-property',
      title: 'Hak Kekayaan Intelektual',
      icon: <Shield className="w-6 h-6" />,
      content: [
        'Semua hak kekayaan intelektual dalam Website dan Konten dimiliki oleh PT MUTIARA NIAGA ABADI atau pemberi lisensi kami.',
        '',
        '**Hak yang Dilindungi:**',
        '• Merek dagang, logo, dan nama dagang PT MNA',
        '• Desain, tampilan, dan tata letak Website',
        '• Konten asli, teks, gambar, video, dan materi lainnya',
        '• Kode sumber, perangkat lunak, dan teknologi yang mendasari',
        '',
        'Anda diberikan lisensi terbatas, tidak eksklusif, dan tidak dapat dialihkan untuk mengakses dan menggunakan Website untuk tujuan pribadi atau bisnis yang sah.',
        '',
        'Anda tidak boleh:',
        '• Menyalin, mendistribusikan, atau memodifikasi Konten tanpa izin tertulis',
        '• Menggunakan merek dagang atau logo kami tanpa izin',
        '• Membuat karya turunan dari Website atau Konten'
      ]
    },
    {
      id: 'services',
      title: 'Layanan',
      icon: <CheckCircle className="w-6 h-6" />,
      content: [
        '**Deskripsi Layanan:**',
        'PT MNA menyediakan berbagai layanan bisnis termasuk:',
        '• **E-Commerce:** Pengembangan platform toko online, marketplace, dan solusi perdagangan digital',
        '• **Pemasaran:** Strategi pemasaran digital, SEO, social media marketing, dan konten marketing',
        '• **Produksi:** Layanan manufaktur, pengembangan produk, dan optimasi proses produksi',
        '• **Jasa:** Konsultasi bisnis, IT solutions, dan layanan profesional lainnya',
        '• **Logistik:** Manajemen rantai pasok, pengiriman, dan solusi distribusi',
        '',
        '**Ketersediaan Layanan:**',
        '• Kami berusaha untuk menjaga ketersediaan Layanan 24/7, namun tidak menjamin 100% uptime',
        '• Pemeliharaan terjadwal dapat dilakukan dengan pemberitahuan sebelumnya',
        '• Kami berhak mengubah atau menghentikan Layanan kapan saja'
      ]
    },
    {
      id: 'user-content',
      title: 'Konten Pengguna',
      icon: <FileText className="w-6 h-6" />,
      content: [
        '**Definisi Konten Pengguna:**',
        'Konten Pengguna meliputi semua materi yang Anda unggah, kirim, atau buat tersedia melalui Website, termasuk tetapi tidak terbatas pada:',
        '• Informasi profil dan data pribadi',
        '• Pesan, komentar, dan ulasan',
        '• File dokumen, gambar, dan media lainnya',
        '• Informasi bisnis dan perusahaan',
        '',
        '**Hak dan Lisensi:**',
        '• Anda mempertahankan kepemilikan atas Konten Pengguna Anda',
        '• Anda memberikan kami lisensi global, non-eksklusif untuk menggunakan Konten Pengguna',
        '• Lisensi ini mencakup penggunaan untuk operasi, peningkatan, dan promosi Layanan',
        '',
        '**Tanggung Jawab:**',
        '• Anda bertanggung jawab penuh atas Konten Pengguna yang Anda unggah',
        '• Anda menjamin bahwa Konten Pengguna tidak melanggar hak pihak ketiga',
        '• Kami berhak menghapus Konten Pengguna yang melanggar Syarat ini'
      ]
    },
    {
      id: 'payment',
      title: 'Pembayaran dan Biaya',
      icon: <Scale className="w-6 h-6" />,
      content: [
        '**Struktur Biaya:**',
        '• Biaya Layanan akan dijelaskan dalam proposal atau perjanjian kontrak terpisah',
        '• Biaya dapat berupa one-time payment, subscription, atau project-based',
        '• Harga dapat berubah sewaktu-waktu dengan pemberitahuan sebelumnya',
        '',
        '**Metode Pembayaran:**',
        '• Kami menerima berbagai metode pembayaran termasuk transfer bank, kartu kredit, dan e-wallet',
        '• Pembayaran harus dilakukan sesuai dengan jadwal yang ditentukan dalam perjanjian',
        '• Keterlambatan pembayaran dapat dikenakan denda atau bunga',
        '',
        '**Kebijakan Pengembalian:**',
        '• Pengembalian dana akan diproses sesuai dengan kebijakan yang berlaku',
        '• Pengembalian untuk Layanan yang sudah digunakan mungkin tidak tersedia',
        '• Keputusan pengembalian dana sepenuhnya berada di PT MNA'
      ]
    },
    {
      id: 'confidentiality',
      title: 'Kerahasiaan',
      icon: <Shield className="w-6 h-6" />,
      content: [
        '**Informasi Rahasia:**',
        'Informasi Rahasia meliputi semua data dan informasi yang dibagikan antara PT MNA dan Pengguna dalam kerangka kerjasama, termasuk:',
        '• Data bisnis dan keuangan',
        '• Strategi perusahaan dan rencana bisnis',
        '• Informasi pelanggan dan supplier',
        '• Teknologi, proses, dan metode operasional',
        '• Informasi yang ditandai sebagai "Rahasia" atau "Confidential"',
        '',
        '**Kewajiban Kerahasiaan:**',
        '• Kedua belah pihak setuju untuk menjaga kerahasiaan Informasi Rahasia',
        '• Informasi Rahasia tidak boleh dibagikan kepada pihak ketiga tanpa izin tertulis',
        '• Kewajiban kerahasiaan tetap berlaku setelah berakhirnya perjanjian',
        '',
        '**Pengecualian:**',
        '• Informasi yang telah menjadi pengetahuan umum',
        '• Informasi yang diperoleh secara legal dari pihak ketiga',
        '• Informasi yang diwajibkan oleh hukum atau perintah pengadilan'
      ]
    },
    {
      id: 'termination',
      title: 'Penghentian',
      icon: <Ban className="w-6 h-6" />,
      content: [
        '**Penghentian oleh Pengguna:**',
        '• Anda dapat menghentikan penggunaan Website kapan saja',
        '• Untuk Layanan berlangganan, Anda dapat berhenti berlangganan sesuai dengan kebijakan yang berlaku',
        '• Penghentian tidak membatalkan kewajiban pembayaran yang telah timbul',
        '',
        '**Penghentian oleh PT MNA:**',
        '• Kami dapat menghentikan akses Anda jika Anda melanggar Syarat ini',
        '• Penghentian dapat dilakukan dengan atau tanpa pemberitahuan sebelumnya',
        '• Kami berhak menghentikan Layanan kapan saja dengan alasan bisnis yang sah',
        '',
        '**Efek Penghentian:**',
        '• Hak akses Anda ke Website dan Layanan akan dihentikan',
        '• Kami dapat menghapus akun dan data Anda sesuai dengan kebijakan penyimpanan data',
        '• Beberapa ketentuan akan tetap berlaku setelah penghentian (misalnya kerahasiaan, penyelesaian sengketa)'
      ]
    },
    {
      id: 'disclaimers',
      title: 'Penafian dan Batasan Tanggung Jawab',
      icon: <AlertTriangle className="w-6 h-6" />,
      content: [
        '**Penafian Jaminan:**',
        'Website dan Layanan disediakan "sebagaimana adanya" tanpa jaminan dalam bentuk apa pun, baik tersurat maupun tersirat.',
        '',
        'Kami tidak menjamin:',
        '• Akurasi, kelengkapan, atau keandalan Konten',
        '• Ketersediaan tanpa gangguan dari Website dan Layanan',
        '• Kesesuaian Website untuk tujuan tertentu',
        '• Keamanan 100% dari serangan cyber atau kebocoran data',
        '',
        '**Batasan Tanggung Jawab:**',
        '• Tanggung jawab kami maksimal sebesar jumlah yang telah Anda bayarkan kepada kami',
        '• Kami tidak bertanggung jawab atas kerugian tidak langsung, insidental, atau konsekuensial',
        '• Kami tidak bertanggung jawab atas kerugian bisnis, keuntungan yang hilang, atau reputasi',
        '',
        'Beberapa yurisdiksi tidak mengizinkan pengecualian atau batasan tanggung jawab, sehingga beberapa batasan ini mungkin tidak berlaku untuk Anda.'
      ]
    },
    {
      id: 'disputes',
      title: 'Penyelesaian Sengketa',
      icon: <Gavel className="w-6 h-6" />,
      content: [
        '**Negosiasi:**',
        'Jika terjadi sengketa terkait Syarat ini, kedua belah pihak setuju untuk terlebih dahulu mencoba menyelesaikan melalui negosiasi yang baik.',
        '',
        '**Mediasi:**',
        'Jika negosiasi gagal, sengketa akan diselesaikan melalui mediasi yang dilakukan oleh mediator netral yang disetujui kedua belah pihak.',
        '',
        '**Yurisdiksi:**',
        '• Syarat ini diatur oleh hukum Republik Indonesia',
        '• Sengketa yang tidak dapat diselesaikan melalui mediasi akan diajukan ke pengadilan di Batam, Indonesia',
        '• Anda setuju dengan yurisdiksi eksklusif pengadilan Indonesia',
        '',
        '**Biaya:**',
        'Biaya penyelesaian sengketa (termasuk pengacara dan mediator) akan ditanggung oleh pihak yang kalah, kecuali ditentukan lain oleh pengadilan.'
      ]
    },
    {
      id: 'changes',
      title: 'Perubahan Syarat dan Ketentuan',
      icon: <Clock className="w-6 h-6" />,
      content: [
        '**Hak untuk Mengubah:**',
        'PT MUTIARA NIAGA ABADI berhak mengubah Syarat ini kapan saja dengan alasan bisnis yang sah.',
        '',
        '**Pemberitahuan Perubahan:**',
        '• Perubahan material akan diberitahukan melalui email atau pemberitahuan di Website',
        '• Perubahan minor akan diterbitkan di halaman ini dengan tanggal pembaruan',
        '• Perubahan akan berlaku setelah 30 hari dari pemberitahuan, kecuali untuk perubahan keamanan atau legal',
        '',
        '**Kewajiban Pengguna:**',
        '• Anda bertanggung jawab untuk memeriksa Syarat ini secara berkala',
        '• Penggunaan terus-menerus Website setelah perubahan berarti Anda menerima Syarat yang diperbarui',
        '• Jika Anda tidak setuju dengan perubahan, Anda harus menghentikan penggunaan Website'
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
            <Badge className="mb-6 bg-blue-100 text-blue-900">Syarat & Ketentuan</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Syarat & 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                {" "}Ketentuan
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Syarat dan Ketentuan ini mengatur penggunaan website dan layanan 
              yang disediakan oleh PT MUTIARA NIAGA ABADI.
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
              <strong> Versi:</strong> 3.0 | 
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
                <h2 className="text-2xl font-bold mb-6">Hubungi Kami untuk Pertanyaan Hukum</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-2">Email Legal</h3>
                    <p className="text-blue-100">legal@mutiaraniagaabadi.com</p>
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
                    <strong>Tim Legal:</strong> 
                    Tim hukum kami siap membantu dengan pertanyaan atau klarifikasi terkait Syarat dan Ketentuan ini.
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
              Pertanyaan Tentang Syarat & Ketentuan?
            </h3>
            <p className="text-gray-600 mb-6">
              Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan kami atau cara kerja Layanan kami, jangan ragu untuk menghubungi tim legal kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white"
                href="/contact"
              >
                Hubungi Tim Legal
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
                href="/privacy"
              >
                Lihat Kebijakan Privasi
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
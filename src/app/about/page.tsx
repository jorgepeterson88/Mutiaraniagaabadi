'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Award, 
  Users, 
  Target, 
  Eye, 
  CheckCircle,
  TrendingUp,
  Globe,
  Shield,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react'

export default function AboutPage() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Integritas",
      description: "Kami berkomitmen untuk selalu jujur, transparan, dan bertanggung jawab dalam setiap tindakan bisnis."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Profesionalisme",
      description: "Memberikan layanan terbaik dengan standar tinggi dan pendekatan yang solutif untuk setiap klien."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Kepedulian",
      description: "Mengutamakan kepuasan klien dan membangun hubungan jangka panjang yang saling menguntungkan."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Inovasi",
      description: "Terus berinovasi dan mengikuti perkembangan teknologi untuk memberikan solusi terdepan."
    }
  ]

  const achievements = [
    { number: "10+", label: "Tahun Pengalaman", icon: <Clock className="w-6 h-6" /> },
    { number: "500+", label: "Klien Puas", icon: <Users className="w-6 h-6" /> },
    { number: "50+", label: "Proyek Selesai", icon: <CheckCircle className="w-6 h-6" /> },
    { number: "24/7", label: "Dukungan", icon: <Star className="w-6 h-6" /> }
  ]

  const certifications = [
    {
      name: "ISO 9001:2015",
      description: "Sistem Manajemen Mutu",
      status: "Tersertifikasi"
    },
    {
      name: "SIUP",
      description: "Surat Izin Usaha Perdagangan",
      status: "Aktif"
    },
    {
      name: "TDP",
      description: "Tanda Daftar Perusahaan",
      status: "Aktif"
    },
    {
      name: "NPWP",
      description: "Nomor Pokok Wajib Pajak",
      status: "Aktif"
    }
  ]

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
              <a href="/about" className="text-blue-900 font-semibold">Tentang Kami</a>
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
            <Badge className="mb-6 bg-blue-100 text-blue-900">Tentang Kami</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Mitra Terpercaya untuk
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                {" "}Kesuksesan Bisnis Anda
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Sejak 2014, PT MUTIARA NIAGA ABADI telah menjadi mitra bisnis terpercaya 
              bagi ratusan perusahaan dalam menyediakan solusi E-Commerce, pemasaran, 
              produksi, dan jasa yang komprehensif.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Perjalanan Kami
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    PT MUTIARA NIAGA ABADI didirikan pada tahun 2014 dengan komitmen untuk 
                    menjadi solusi bisnis terintegrasi yang andal bagi perusahaan di Indonesia. 
                    Berawal dari layanan E-Commerce sederhana, kami telah berkembang menjadi 
                    perusahaan multi-sektor yang melayani berbagai kebutuhan bisnis.
                  </p>
                  <p>
                    Dengan pengalaman lebih dari 10 tahun, kami telah membangun reputasi 
                    sebagai mitra yang dapat diandalkan, menghadirkan solusi inovatif yang 
                    membantu klien kami mencapai pertumbuhan bisnis yang berkelanjutan.
                  </p>
                  <p>
                    Kami percaya bahwa kesuksesan klien adalah kesuksesan kami, dan itulah 
                    mengapa kami selalu berusaha memberikan layanan terbaik dengan standar 
                    kualitas tertinggi.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <Card key={index} className="border-0 shadow-lg text-center p-6">
                    <CardContent className="p-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                        {achievement.icon}
                      </div>
                      <div className="text-3xl font-bold text-blue-900 mb-2">
                        {achievement.number}
                      </div>
                      <div className="text-gray-600">
                        {achievement.label}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-yellow-100 text-yellow-800">Visi & Misi</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Arah dan Tujuan Kami
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mb-6 text-white">
                    <Eye className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Visi</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Menjadi perusahaan terdepan dalam penyediaan solusi bisnis terintegrasi 
                    di Indonesia, yang diakui karena inovasi, kualitas, dan komitmen 
                    terhadap kepuasan pelanggan.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mb-6 text-white">
                    <Target className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Misi</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                      <span>Memberikan solusi bisnis yang inovatif dan efektif</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                      <span>Membangun hubungan jangka panjang dengan klien</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                      <span>Terus meningkatkan kualitas layanan dan produk</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                      <span>Menjadi mitra pertumbuhan bagi klien kami</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-blue-100 text-blue-900">Nilai-Nilai Perusahaan</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Fondasi Perusahaan Kami
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Nilai-nilai ini menjadi panduan dalam setiap keputusan dan tindakan kami 
                untuk memberikan layanan terbaik kepada klien.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Legal & Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-green-100 text-green-800">Sertifikasi & Legalitas</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Kepatuhan dan Sertifikasi
              </h2>
              <p className="text-xl text-gray-600">
                Kami memastikan semua operasional bisnis kami mematuhi regulasi yang berlaku 
                dan memiliki sertifikasi yang diperlukan.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                      <Award className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{cert.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{cert.description}</p>
                    <Badge className="bg-green-100 text-green-800">
                      {cert.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Legal Perusahaan</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Identitas Perusahaan</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li><strong>Nama Perusahaan:</strong> PT MUTIARA NIAGA ABADI</li>
                    <li><strong>Status:</strong> Perseroan Terbatas (PT)</li>
                    <li><strong>Tahun Berdiri:</strong> 2014</li>
                    <li><strong>Bidang Usaha:</strong> E-Commerce, Pemasaran, Produksi, Jasa</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Alamat Kantor</h4>
                  <div className="text-gray-600">
                    <p>
                      Kompleks pertokon pasar shopping centre Blok D No.04<br />
                      Desa/Kelurahan Bengkong Laut<br />
                      Kec. Bengkong, Kota Batam<br />
                      Provinsi Kepulauan Riau 29458
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-900">Tim Kami</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tim Profesional Siap Melayani Anda
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Didukung oleh tim berpengalaman yang siap memberikan solusi terbaik 
              untuk kebutuhan bisnis Anda.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    <Users className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Tim Ahli</h3>
                  <p className="text-gray-600">
                    Profesional berpengalaman di berbagai bidang industri
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    <Globe className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Jangkauan Global</h3>
                  <p className="text-gray-600">
                    Melayani klien dari berbagai daerah di Indonesia
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    <Clock className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Dukungan 24/7</h3>
                  <p className="text-gray-600">
                    Siap membantu Anda kapan saja dibutuhkan
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Siap Memulai Kerjasama dengan Kami?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Mari diskusikan kebutuhan bisnis Anda dan dapatkan solusi terbaik 
              dari tim profesional kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 text-lg"
                href="/contact"
              >
                Konsultasi Gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg transition-all"
                href="/services"
              >
                Lihat Layanan Kami
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
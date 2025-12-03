'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  ShoppingBag,
  TrendingUp,
  Package,
  Users,
  Truck,
  Award,
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react'
import { AnimatedSection, StaggeredContainer, Counter, FloatingElement } from '@/components/animations'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: "E-Commerce",
      description: "Solusi perdagangan elektronik terintegrasi untuk meningkatkan jangkauan pasar dan penjualan digital Anda."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Pemasaran",
      description: "Strategi pemasaran komprehensif untuk membangun brand awareness dan meningkatkan konversi."
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Produksi",
      description: "Layanan produksi berkualitas dengan standar internasional untuk berbagai kebutuhan industri."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Jasa",
      description: "Berbagai layanan profesional yang disesuaikan dengan kebutuhan spesifik bisnis Anda."
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Pengiriman",
      description: "Sistem logistik dan pengiriman yang efisien untuk menjamin produk sampai tepat waktu."
    }
  ]

  const stats = [
    { value: "500+", label: "Klien Puas" },
    { value: "10+", label: "Tahun Pengalaman" },
    { value: "50+", label: "Proyek Selesai" },
    { value: "24/7", label: "Dukungan" }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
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

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-900 transition-colors">Beranda</a>
              <a href="#about" className="text-gray-700 hover:text-blue-900 transition-colors">Tentang Kami</a>
              <a href="#services" className="text-gray-700 hover:text-blue-900 transition-colors">Layanan</a>
              <a href="#portfolio" className="text-gray-700 hover:text-blue-900 transition-colors">Portfolio</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-900 transition-colors">Kontak</a>
              <Button className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white">
                Hubungi Kami
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 space-y-3">
              <a href="#home" className="block text-gray-700 hover:text-blue-900 transition-colors">Beranda</a>
              <a href="#about" className="block text-gray-700 hover:text-blue-900 transition-colors">Tentang Kami</a>
              <a href="#services" className="block text-gray-700 hover:text-blue-900 transition-colors">Layanan</a>
              <a href="#portfolio" className="block text-gray-700 hover:text-blue-900 transition-colors">Portfolio</a>
              <a href="#contact" className="block text-gray-700 hover:text-blue-900 transition-colors">Kontak</a>
              <Button className="w-full bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white">
                Hubungi Kami
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-blue-700/10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection delay={0.2}>
              <Badge className="mb-6 bg-yellow-500 text-white px-4 py-2">
                🏆 Terpercaya Sejak 2014
              </Badge>
            </AnimatedSection>
            
            <AnimatedSection delay={0.4}>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Solusi Bisnis
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                  {" "}Terintegrasi
                </span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection delay={0.6}>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Mitra terpercaya untuk E-Commerce, Pemasaran, Produksi, dan Jasa profesional 
                yang menghadirkan solusi inovatif untuk kesuksesan bisnis Anda.
              </p>
            </AnimatedSection>
            
            <AnimatedSection delay={0.8}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white px-8 py-4 text-lg"
                  onClick={() => scrollToSection('contact')}
                >
                  Konsultasi Gratis Sekarang
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-4 text-lg transition-all"
                  onClick={() => scrollToSection('services')}
                >
                  Lihat Layanan Kami
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={1}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-blue-900 mb-1">
                      <Counter end={parseInt(stat.value.replace(/\D/g, ''))} suffix={stat.value.replace(/\d/g, '')} />
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-16">
                <Badge className="mb-4 bg-blue-100 text-blue-900">Tentang Kami</Badge>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Mengapa Memilih PT MUTIARA NIAGA ABADI?
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Kami adalah mitra bisnis terpercaya dengan pengalaman lebih dari 10 tahun 
                  dalam menyediakan solusi komprehensif untuk berbagai kebutuhan perusahaan.
                </p>
              </div>
            </AnimatedSection>

            <StaggeredContainer staggerDelay={0.2}>
              <div className="grid md:grid-cols-3 gap-8">
                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Berpengalaman</h3>
                    <p className="text-gray-600">
                      Lebih dari 10 tahun pengalaman dalam industri E-Commerce, pemasaran, dan produksi.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Terpercaya</h3>
                    <p className="text-gray-600">
                      Ratusan klien puas telah mempercayakan bisnis mereka kepada kami.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Profesional</h3>
                    <p className="text-gray-600">
                      Tim profesional yang siap memberikan solusi terbaik untuk kebutuhan bisnis Anda.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </StaggeredContainer>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-16">
                <Badge className="mb-4 bg-yellow-100 text-yellow-800">Layanan Kami</Badge>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Solusi Lengkap untuk Bisnis Anda
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Kami menyediakan berbagai layanan profesional untuk mendukung pertumbuhan dan kesuksesan bisnis Anda.
                </p>
              </div>
            </AnimatedSection>

            <StaggeredContainer staggerDelay={0.15}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center mb-4 text-white">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <Button variant="ghost" className="text-blue-900 hover:bg-blue-50 p-0">
                        Pelajari Lebih Lanjut <ChevronRight className="ml-1 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </StaggeredContainer>

            <AnimatedSection delay={0.8}>
              <div className="text-center mt-12">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white px-8 py-4 text-lg"
                  onClick={() => scrollToSection('contact')}
                >
                  Ajukan Penawaran Terbaik
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Jadikan Ide Anda Menjadi Sebuah Bisnis
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Konsultasikan kebutuhan bisnis Anda dengan tim profesional kami dan dapatkan solusi terbaik untuk kesuksesan perusahaan Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 text-lg"
                onClick={() => scrollToSection('contact')}
              >
                Konsultasi Gratis Sekarang
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg transition-all"
              >
                <Phone className="mr-2 w-5 h-5" />
                0878-5534-0727
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-blue-100 text-blue-900">Kontak Kami</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Hubungi Kami untuk Konsultasi Gratis
              </h2>
              <p className="text-xl text-gray-600">
                Tim kami siap membantu Anda menemukan solusi terbaik untuk kebutuhan bisnis.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Informasi Kontak</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                      <div className="font-semibold">Alamat</div>
                      <div className="text-gray-600">
                        Kompleks pertokon pasar shopping centre Blok D No.04, 
                        Desa/Kelurahan Bengkong Laut, Kec. Bengkong, 
                        Kota Batam, Provinsi Kepulauan Riau 29458
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                      <div className="font-semibold">Telepon</div>
                      <div className="text-gray-600">0878-5534-0727</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-gray-600">info@mutiaraniagaabadi.com</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg p-6 text-white">
                  <h4 className="text-xl font-semibold mb-3">Jam Operasional</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Senin - Jumat:</span>
                      <span>09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sabtu:</span>
                      <span>09:00 - 15:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Minggu:</span>
                      <span>Tutup</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-6">Kirim Pesan</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan nama lengkap Anda"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subjek
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Subjek pesan"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pesan
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Jelaskan kebutuhan Anda..."
                    ></textarea>
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white"
                  >
                    Kirim Pesan
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <span className="font-bold text-xl">PT MUTIARA NIAGA ABADI</span>
              </div>
              <p className="text-gray-400">
                Mitra terpercaya untuk solusi bisnis terintegrasi di Indonesia.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">E-Commerce</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pemasaran</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Produksi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Jasa</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Karir</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>0878-5534-0727</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>info@mutiaraniagaabadi.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Batam, Kepulauan Riau</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PT MUTIARA NIAGA ABADI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
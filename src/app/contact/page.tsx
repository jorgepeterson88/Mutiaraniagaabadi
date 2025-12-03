'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Navigation
} from 'lucide-react'

export default function ContactPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        subject: '',
        message: ''
      })
    }, 3000)
  }

  const services = [
    'E-Commerce',
    'Pemasaran Digital',
    'Produksi & Manufaktur',
    'Jasa Konsultasi',
    'Logistik & Pengiriman',
    'Lainnya'
  ]

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Alamat Kantor",
      content: "Kompleks pertokon pasar shopping centre Blok D No.04, Desa/Kelurahan Bengkong Laut, Kec. Bengkong, Kota Batam, Provinsi Kepulauan Riau 29458",
      color: "from-blue-900 to-blue-700"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Telepon",
      content: "+62 878-5534-0727",
      color: "from-yellow-500 to-yellow-600"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "info@mutiaraniagaabadi.com",
      color: "from-blue-900 to-blue-700"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Jam Operasional",
      content: "Senin - Jumat: 09:00 - 18:00\nSabtu: 09:00 - 15:00\nMinggu: Tutup",
      color: "from-yellow-500 to-yellow-600"
    }
  ]

  const faqs = [
    {
      question: "Bagaimana cara memulai kerjasama dengan PT MUTIARA NIAGA ABADI?",
      answer: "Anda dapat menghubungi kami melalui form kontak, telepon, atau email. Tim kami akan segera merespons dan menjadwalkan konsultasi awal."
    },
    {
      question: "Berapa lama waktu yang dibutuhkan untuk memulai proyek?",
      answer: "Waktu yang dibutuhkan bervariasi tergantung pada kompleksitas proyek. Umumnya, proyek dapat dimulai dalam 1-2 minggu setelah kesepakatan awal."
    },
    {
      question: "Apakah Anda menyediakan layanan konsultasi gratis?",
      answer: "Ya, kami menyediakan konsultasi awal gratis untuk membahas kebutuhan bisnis Anda dan memberikan rekomendasi solusi yang tepat."
    },
    {
      question: "Di area mana saja Anda melayani klien?",
      answer: "Kami melayani klien di seluruh Indonesia dengan fokus utama di area Batam dan sekitarnya. Untuk proyek tertentu, kami juga dapat melayani klien internasional."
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
              <a href="/about" className="text-gray-700 hover:text-blue-900 transition-colors">Tentang Kami</a>
              <a href="/services" className="text-gray-700 hover:text-blue-900 transition-colors">Layanan</a>
              <a href="/portfolio" className="text-gray-700 hover:text-blue-900 transition-colors">Portfolio</a>
              <a href="/contact" className="text-blue-900 font-semibold">Kontak</a>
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
            <Badge className="mb-6 bg-blue-100 text-blue-900">Hubungi Kami</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Mari
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                {" "}Berkolaborasi
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Kami siap membantu Anda menemukan solusi terbaik untuk kebutuhan bisnis. 
              Hubungi kami hari ini untuk konsultasi gratis.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-full flex items-center justify-center mx-auto mb-4 text-white`}>
                      {info.icon}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                    <p className="text-gray-600 text-sm whitespace-pre-line">{info.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Kirim Pesan kepada Kami
                </h2>
                
                {isSubmitted ? (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                        Pesan Terkirim!
                      </h3>
                      <p className="text-gray-600">
                        Terima kasih telah menghubungi kami. Tim kami akan segera merespons pesan Anda.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-8">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nama Lengkap *
                            </label>
                            <input
                              type="text"
                              name="name"
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                              placeholder="John Doe"
                              value={formData.name}
                              onChange={handleInputChange}
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email *
                            </label>
                            <input
                              type="email"
                              name="email"
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                              placeholder="john@example.com"
                              value={formData.email}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nomor Telepon
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                              placeholder="+62 812-3456-7890"
                              value={formData.phone}
                              onChange={handleInputChange}
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Perusahaan
                            </label>
                            <input
                              type="text"
                              name="company"
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                              placeholder="PT Example"
                              value={formData.company}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Layanan yang Dibutuhkan
                          </label>
                          <select
                            name="service"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                            value={formData.service}
                            onChange={handleInputChange}
                          >
                            <option value="">Pilih Layanan</option>
                            {services.map((service) => (
                              <option key={service} value={service}>
                                {service}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Subjek *
                          </label>
                          <input
                            type="text"
                            name="subject"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                            placeholder="Subjek pesan Anda"
                            value={formData.subject}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Pesan *
                          </label>
                          <textarea
                            name="message"
                            required
                            rows={6}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent resize-none"
                            placeholder="Jelaskan kebutuhan bisnis Anda..."
                            value={formData.message}
                            onChange={handleInputChange}
                          ></textarea>
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                              Mengirim...
                            </>
                          ) : (
                            <>
                              <Send className="mr-2 w-5 h-5" />
                              Kirim Pesan
                            </>
                          )}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Map & Additional Info */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Lokasi Kami
                </h2>
                
                {/* Map Placeholder */}
                <Card className="border-0 shadow-lg mb-6">
                  <CardContent className="p-0">
                    <div className="relative h-96 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                            <MapPin className="w-10 h-10" />
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            PT MUTIARA NIAGA ABADI
                          </h3>
                          <p className="text-gray-600 mb-4">
                            Kompleks pertokon pasar shopping centre Blok D No.04<br />
                            Bengkong Laut, Batam
                          </p>
                          <Button className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white">
                            <Navigation className="mr-2 w-5 h-5" />
                            Dapatkan Petunjuk Arah
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Contact */}
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      Butuh Bantuan Segera?
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Tim kami siap membantu Anda 24/7 untuk kebutuhan mendesak.
                    </p>
                    <div className="space-y-3">
                      <Button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white">
                        <Phone className="mr-2 w-5 h-5" />
                        +62 878-5534-0727
                      </Button>
                      <Button variant="outline" className="w-full border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white">
                        <MessageSquare className="mr-2 w-5 h-5" />
                        Live Chat Support
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-blue-100 text-blue-900">FAQ</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Siap Memulai Proyek Anda?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Jangan ragu untuk menghubungi kami. Tim profesional siap membantu 
              Anda mewujudkan solusi bisnis terbaik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 text-lg"
                href="tel:+6287855340727"
              >
                <Phone className="mr-2 w-5 h-5" />
                Hubungi Sekarang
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
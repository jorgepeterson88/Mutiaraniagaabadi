'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  ShoppingBag,
  TrendingUp,
  Package,
  Users,
  Truck,
  CheckCircle,
  Star,
  ArrowRight,
  Globe,
  BarChart3,
  Palette,
  Code,
  Megaphone,
  Factory,
  Wrench,
  MapPin,
  Clock,
  Shield,
  Zap
} from 'lucide-react'

export default function ServicesPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeService, setActiveService] = useState('ecommerce')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    {
      id: 'ecommerce',
      icon: <ShoppingBag className="w-8 h-8" />,
      title: "E-Commerce",
      description: "Solusi perdagangan elektronik terintegrasi untuk meningkatkan jangkauan pasar dan penjualan digital Anda.",
      color: "from-blue-900 to-blue-700",
      features: [
        "Website E-Commerce Professional",
        "Mobile Commerce (M-Commerce)",
        "Payment Gateway Integration",
        "Inventory Management System",
        "Order Processing Automation",
        "Customer Relationship Management"
      ],
      benefits: [
        "Meningkatkan jangkauan pasar 24/7",
        "Otomatisasi proses penjualan",
        "Analisis data pelanggan real-time",
        "Biaya operasional lebih efisien"
      ]
    },
    {
      id: 'marketing',
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Pemasaran",
      description: "Strategi pemasaran komprehensif untuk membangun brand awareness dan meningkatkan konversi.",
      color: "from-yellow-500 to-yellow-600",
      features: [
        "Digital Marketing Strategy",
        "Social Media Management",
        "Search Engine Optimization (SEO)",
        "Content Marketing",
        "Email Marketing Campaigns",
        "Performance Analytics"
      ],
      benefits: [
        "Meningkatkan brand awareness",
        "Lead generation yang terukur",
        "ROI yang lebih baik",
        "Target audiens yang tepat"
      ]
    },
    {
      id: 'production',
      icon: <Package className="w-8 h-8" />,
      title: "Produksi",
      description: "Layanan produksi berkualitas dengan standar internasional untuk berbagai kebutuhan industri.",
      color: "from-blue-900 to-blue-700",
      features: [
        "Quality Control Management",
        "Supply Chain Optimization",
        "Manufacturing Process Design",
        "Product Development",
        "Cost Reduction Analysis",
        "Production Planning"
      ],
      benefits: [
        "Kualitas produk terjamin",
        "Efisiensi biaya produksi",
        "Waktu produksi lebih cepat",
        "Kapasitas produksi fleksibel"
      ]
    },
    {
      id: 'services',
      icon: <Users className="w-8 h-8" />,
      title: "Jasa",
      description: "Berbagai layanan profesional yang disesuaikan dengan kebutuhan spesifik bisnis Anda.",
      color: "from-yellow-500 to-yellow-600",
      features: [
        "Business Consulting",
        "IT Solutions & Support",
        "Financial Advisory",
        "Legal Documentation",
        "Training & Development",
        "Project Management"
      ],
      benefits: [
        "Solusi tepat sasaran",
        "Tim profesional berpengalaman",
        "Hasil yang terukur",
        "Dukungan penuh dari awal hingga akhir"
      ]
    },
    {
      id: 'logistics',
      icon: <Truck className="w-8 h-8" />,
      title: "Pengiriman",
      description: "Sistem logistik dan pengiriman yang efisien untuk menjamin produk sampai tepat waktu.",
      color: "from-blue-900 to-blue-700",
      features: [
        "Freight Management",
        "Last Mile Delivery",
        "Tracking System",
        "Warehouse Management",
        "Customs Clearance",
        "Reverse Logistics"
      ],
      benefits: [
        "Pengiriman tepat waktu",
        "Biaya logistik optimal",
        "Tracking real-time",
        "Jangkauan pengiriman luas"
      ]
    }
  ]

  const activeServiceData = services.find(s => s.id === activeService)

  const processSteps = [
    { step: 1, title: "Konsultasi", description: "Memahami kebutuhan dan tujuan bisnis Anda" },
    { step: 2, title: "Perencanaan", description: "Membuat strategi dan rencana kerja yang detail" },
    { step: 3, title: "Implementasi", description: "Melaksanakan solusi dengan tim profesional" },
    { step: 4, title: "Monitoring", description: "Memantau hasil dan melakukan optimasi" }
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
              <a href="/services" className="text-blue-900 font-semibold">Layanan</a>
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
            <Badge className="mb-6 bg-blue-100 text-blue-900">Layanan Kami</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Solusi Bisnis
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                {" "}Terintegrasi
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Kami menyediakan berbagai layanan profesional untuk mendukung pertumbuhan 
              dan kesuksesan bisnis Anda dengan solusi yang komprehensif dan terukur.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card 
                  key={service.id}
                  className={`border-0 shadow-lg hover:shadow-xl transition-all cursor-pointer ${
                    activeService === service.id ? 'ring-2 ring-blue-900' : ''
                  }`}
                  onClick={() => setActiveService(service.id)}
                >
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-4 text-white`}>
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Button variant="ghost" className="text-blue-900 hover:bg-blue-50 p-0">
                      Pelajari Lebih Lanjut <ArrowRight className="ml-1 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail */}
      {activeServiceData && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <div className={`w-20 h-20 bg-gradient-to-br ${activeServiceData.color} rounded-lg flex items-center justify-center mb-6 text-white`}>
                    {activeServiceData.icon}
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">
                    {activeServiceData.title}
                  </h2>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {activeServiceData.description}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                        Fitur Layanan
                      </h3>
                      <ul className="space-y-3">
                        {activeServiceData.features.map((feature, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                        Keuntungan untuk Bisnis Anda
                      </h3>
                      <ul className="space-y-4">
                        {activeServiceData.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <Star className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-gray-600">{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">
                          Butuh Informasi Lebih Lanjut?
                        </h4>
                        <p className="text-gray-600 mb-4">
                          Konsultasikan kebutuhan bisnis Anda dengan tim profesional kami.
                        </p>
                        <Button className="w-full bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white">
                          Konsultasi Gratis
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-yellow-100 text-yellow-800">Proses Kerja</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Cara Kami Membantu Bisnis Anda
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Kami mengikuti proses yang terstruktur untuk memastikan hasil terbaik 
                dan kepuasan pelanggan.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    <span className="text-xl font-bold">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-blue-100 text-blue-900">Mengapa Memilih Kami</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Keunggulan Layanan Kami
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Cepat & Efisien</h3>
                  <p className="text-gray-600">
                    Proses kerja yang dioptimalkan untuk memberikan hasil cepat tanpa mengurangi kualitas.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    <Shield className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Terpercaya</h3>
                  <p className="text-gray-600">
                    Lebih dari 10 tahun pengalaman dengan ratusan klien puas yang telah membuktikan kualitas kami.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Tim Profesional</h3>
                  <p className="text-gray-600">
                    Didukung oleh tim ahli yang berpengalaman di berbagai bidang industri.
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
              Siap Meningkatkan Bisnis Anda?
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
                href="/portfolio"
              >
                Lihat Portfolio Kami
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
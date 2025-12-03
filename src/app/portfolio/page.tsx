'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  ExternalLink,
  Calendar,
  Users,
  MapPin,
  Filter,
  Search,
  Star,
  ArrowRight,
  ShoppingBag,
  TrendingUp,
  Package,
  Factory,
  Truck
} from 'lucide-react'

export default function PortfolioPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const categories = [
    { id: 'all', name: 'Semua' },
    { id: 'ecommerce', name: 'E-Commerce' },
    { id: 'marketing', name: 'Pemasaran' },
    { id: 'production', name: 'Produksi' },
    { id: 'logistics', name: 'Pengiriman' }
  ]

  const projects = [
    {
      id: 1,
      title: "Platform E-Commerce Fashion",
      category: "ecommerce",
      client: "PT Fashion Indonesia",
      location: "Jakarta",
      date: "2024",
      description: "Pengembangan platform e-commerce comprehensive untuk brand fashion ternama dengan fitur multi-vendor dan payment gateway integration.",
      image: "/api/placeholder/400/300",
      tags: ["Web Development", "E-Commerce", "Mobile App"],
      results: ["Penjualan +300%", "10,000+ Users", "4.8/5 Rating"],
      icon: <ShoppingBag className="w-6 h-6" />
    },
    {
      id: 2,
      title: "Digital Marketing Campaign",
      category: "marketing",
      client: "PT Food & Beverage",
      location: "Surabaya",
      date: "2024",
      description: "Strategi digital marketing 360 derajat untuk meluncurkan produk baru F&B dengan focus pada social media dan influencer marketing.",
      image: "/api/placeholder/400/300",
      tags: ["Digital Marketing", "Social Media", "Content Strategy"],
      results: ["Brand Awareness +250%", "50K+ Engagement", "ROI 450%"],
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      id: 3,
      title: "Manufacturing Optimization",
      category: "production",
      client: "PT Manufacturing Pro",
      location: "Batam",
      date: "2023",
      description: "Optimasi proses produksi dengan implementasi lean manufacturing dan quality control system untuk meningkatkan efisiensi.",
      image: "/api/placeholder/400/300",
      tags: ["Manufacturing", "Quality Control", "Process Optimization"],
      results: ["Efficiency +40%", "Defect Rate -60%", "Cost Reduction -25%"],
      icon: <Package className="w-6 h-6" />
    },
    {
      id: 4,
      title: "Logistics Management System",
      category: "logistics",
      client: "PT Logistics Solutions",
      location: "Medan",
      date: "2023",
      description: "Implementasi sistem manajemen logistik terintegrasi dengan real-time tracking dan warehouse management system.",
      image: "/api/placeholder/400/300",
      tags: ["Logistics", "Tracking System", "Warehouse Management"],
      results: ["Delivery Time -30%", "Accuracy +95%", "Cost Savings -20%"],
      icon: <Truck className="w-6 h-6" />
    },
    {
      id: 5,
      title: "Multi-Vendor Marketplace",
      category: "ecommerce",
      client: "PT Marketplace Indonesia",
      location: "Bandung",
      date: "2023",
      description: "Pengembangan marketplace multi-vendor dengan fitur escrow payment, dispute resolution, dan analytics dashboard.",
      image: "/api/placeholder/400/300",
      tags: ["Marketplace", "Multi-Vendor", "FinTech"],
      results: ["500+ Vendors", "100K+ Transactions", "Revenue +400%"],
      icon: <ShoppingBag className="w-6 h-6" />
    },
    {
      id: 6,
      title: "Brand Rejuvenation Campaign",
      category: "marketing",
      client: "PT Retail Legacy",
      location: "Yogyakarta",
      date: "2023",
      description: "Transformasi brand dan repositioning untuk retail brand yang sudah berdiri 20 tahun dengan target market millennials.",
      image: "/api/placeholder/400/300",
      tags: ["Branding", "Market Research", "Digital Transformation"],
      results: ["Market Share +15%", "Young Audience +200%", "Sales Growth +180%"],
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      id: 7,
      title: "Smart Factory Implementation",
      category: "production",
      client: "PT Industry 4.0",
      location: "Bekasi",
      date: "2022",
      description: "Transformasi factory konvensional menjadi smart factory dengan IoT implementation dan predictive maintenance.",
      image: "/api/placeholder/400/300",
      tags: ["IoT", "Smart Factory", "Industry 4.0"],
      results: ["Productivity +35%", "Downtime -70%", "Quality +25%"],
      icon: <Factory className="w-6 h-6" />
    },
    {
      id: 8,
      title: "Cross-Border Logistics",
      category: "logistics",
      client: "PT Global Trade",
      location: "Batam",
      date: "2022",
      description: "Pengembangan sistem logistik lintas batas dengan customs clearance automation dan multi-carrier integration.",
      image: "/api/placeholder/400/300",
      tags: ["Cross-Border", "Customs", "International Logistics"],
      results: ["Clearance Time -50%", "Cost Savings -30%", "Accuracy +98%"],
      icon: <Truck className="w-6 h-6" />
    }
  ]

  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === 'all' || project.category === activeFilter
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getCategoryIcon = (category) => {
    const icons = {
      ecommerce: <ShoppingBag className="w-5 h-5" />,
      marketing: <TrendingUp className="w-5 h-5" />,
      production: <Package className="w-5 h-5" />,
      logistics: <Truck className="w-5 h-5" />
    }
    return icons[category] || <Package className="w-5 h-5" />
  }

  const getCategoryColor = (category) => {
    const colors = {
      ecommerce: "from-blue-900 to-blue-700",
      marketing: "from-yellow-500 to-yellow-600",
      production: "from-green-500 to-green-600",
      logistics: "from-purple-500 to-purple-600"
    }
    return colors[category] || "from-gray-500 to-gray-600"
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
              <a href="/portfolio" className="text-blue-900 font-semibold">Portfolio</a>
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
            <Badge className="mb-6 bg-blue-100 text-blue-900">Portfolio</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Proyek
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                {" "}Terbaik Kami
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Lihat bagaimana kami telah membantu ratusan klien mencapai kesuksesan 
              melalui solusi bisnis yang inovatif dan terukur.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-900 mb-2">50+</div>
                <div className="text-gray-600">Proyek Selesai</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-900 mb-2">500+</div>
                <div className="text-gray-600">Klien Puas</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-900 mb-2">10+</div>
                <div className="text-gray-600">Tahun Pengalaman</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-900 mb-2">98%</div>
                <div className="text-gray-600">Tingkat Kepuasan</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={activeFilter === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter(category.id)}
                    className={`${
                      activeFilter === category.id 
                        ? 'bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600' 
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {getCategoryIcon(category.id)}
                    <span className="ml-2">{category.name}</span>
                  </Button>
                ))}
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari proyek..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="border-0 shadow-lg hover:shadow-xl transition-all group">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <div className={`h-48 bg-gradient-to-br ${getCategoryColor(project.category)} flex items-center justify-center`}>
                      {project.icon}
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white text-gray-900">
                        {categories.find(c => c.id === project.category)?.name}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-600">{project.client}</p>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {project.date}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      {project.results.map((result, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <Star className="w-4 h-4 text-yellow-500 mr-2" />
                          <span className="text-gray-700">{result}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-1" />
                        {project.location}
                      </div>
                      <Button variant="ghost" size="sm" className="text-blue-900 hover:bg-blue-50">
                        Lihat Detail
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Tidak ada proyek yang ditemukan.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-yellow-100 text-yellow-800">Testimoni Klien</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Apa Kata Klien Kami
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "Tim PT MUTIARA NIAGA ABADI sangat profesional dan berkomitmen. 
                    Platform e-commerce yang mereka bangun telah meningkatkan penjualan kami 300%."
                  </p>
                  <div>
                    <div className="font-semibold">Ahmad Wijaya</div>
                    <div className="text-sm text-gray-500">CEO, PT Fashion Indonesia</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "Strategi digital marketing yang mereka terapkan sangat efektif. 
                    Brand awareness kami meningkat drastis dalam 6 bulan."
                  </p>
                  <div>
                    <div className="font-semibold">Sarah Putri</div>
                    <div className="text-sm text-gray-500">Marketing Director, PT Food & Beverage</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "Optimasi proses produksi yang mereka lakukan telah menghemat biaya operasional kami 25%. 
                    Sangat direkomendasikan!"
                  </p>
                  <div>
                    <div className="font-semibold">Budi Santoso</div>
                    <div className="text-sm text-gray-500">Operations Manager, PT Manufacturing Pro</div>
                  </div>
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
              Siap Menjadi Proyek Sukses Berikutnya?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Mari diskusikan kebutuhan bisnis Anda dan mulai proyek yang akan 
            mengubah perusahaan Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 text-lg"
                href="/contact"
              >
                Mulai Proyek Anda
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
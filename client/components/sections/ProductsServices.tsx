import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Grid,
  Building2,
  Shield,
  ShieldCheck,
  Camera,
  Lamp,
  Sun,
  Hammer,
} from "lucide-react";

export default function ProductsServices() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Category filter buttons (icons upgraded)
  const productCategories = [
    { id: "All", label: "All Solutions", icon: <Grid size={20} /> },
    { id: "Construction", label: "Construction", icon: <Building2 size={20} /> },
    { id: "Security", label: "CCTV Security", icon: <Shield size={20} /> },
    { id: "Lighting", label: "Street Lighting", icon: <Lamp size={20} /> },
    { id: "Solar", label: "Solar Energy", icon: <Sun size={20} /> },
  ];

  const productGallery = [
    {
      title: "Residential Buildings",
      category: "Construction",
      description: "Complete residential construction projects",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "Commercial Complex",
      category: "Construction",
      description: "Large-scale commercial building construction",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "CCTV Installation",
      category: "Security",
      description: "Professional security camera installation",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "Access Control Systems",
      category: "Security",
      description: "Advanced access control and monitoring",
      image:
        "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "LED Street Lights",
      category: "Lighting",
      description: "Energy-efficient street lighting solutions",
      image:
        "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "Highway Lighting",
      category: "Lighting",
      description: "Highway and road lighting systems",
      image:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "Solar Panel Systems",
      category: "Solar",
      description: "Complete solar energy installations",
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "Solar Maintenance",
      category: "Solar",
      description: "Professional solar system maintenance",
      image:
        "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&h=600&fit=crop&crop=focalpoint",
    },
  ];

  const filteredProducts =
    activeCategory === "All"
      ? productGallery
      : productGallery.filter((p) => p.category === activeCategory);

  // 🤌 Polished service icons with accent colors
  const services = [
    {
      title: "Construction",
      description: "Complete building and infrastructure construction",
      icon: <Hammer size={28} />,
      accent: "from-amber-400 to-amber-500", // warm construction tone
      ring: "ring-amber-300/40",
    },
    {
      title: "Security Systems",
      description: "CCTV and surveillance system installation",
      icon: <ShieldCheck size={28} />,
      accent: "from-emerald-400 to-emerald-500",
      ring: "ring-emerald-300/40",
    },
    {
      title: "Street Lighting",
      description: "LED and smart street lighting solutions",
      icon: <Lamp size={28} />,
      accent: "from-indigo-400 to-indigo-500",
      ring: "ring-indigo-300/40",
    },
    {
      title: "Solar Energy",
      description: "Solar panel installation and maintenance",
      icon: <Sun size={28} />,
      accent: "from-yellow-400 to-yellow-500",
      ring: "ring-yellow-300/40",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#105399] to-[#33BDFF]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 text-white">
          <div className="text-blue-100 font-semibold text-lg mb-4">
            Products & Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Complete Infrastructure
            <span className="block text-[#FFE066]">Solutions Portfolio</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            From construction and security systems to street lighting and solar
            energy - we deliver comprehensive infrastructure solutions with
            professional excellence.
          </p>
        </div>

        {/* Service Categories (polished icon badges) */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center text-white hover:bg-white/20 transition-all duration-300"
            >
              <div className="mb-4 flex items-center justify-center">
                <div
                  className={[
                    "h-16 w-16 rounded-2xl shadow-inner ring-8 flex items-center justify-center",
                    "bg-gradient-to-br", // gradient accent per service
                    s.accent,
                    s.ring,
                  ].join(" ")}
                >
                  <span className="drop-shadow-sm">{s.icon}</span>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-blue-100">{s.description}</p>
            </div>
          ))}
        </div>

        {/* Product Gallery */}
        <div className="bg-white rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-[#183351] mb-4">
              Our Project Portfolio
            </h3>
            <p className="text-[#757F95] max-w-2xl mx-auto">
              Explore our diverse range of construction, security, lighting, and
              solar projects across different sectors.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {productCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === c.id
                    ? "bg-[#33BDFF] text-white"
                    : "bg-gray-100 text-[#183351] hover:bg-[#33BDFF] hover:text-white"
                }`}
              >
                {c.icon}
                <span>{c.label}</span>
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredProducts.map((product, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h4 className="font-bold text-lg mb-1">{product.title}</h4>
                  <p className="text-sm text-gray-200">{product.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center bg-[#F6F6F6] rounded-2xl p-8">
            <h4 className="text-2xl font-bold text-[#183351] mb-4">
              Need a Custom Infrastructure Solution?
            </h4>
            <p className="text-[#757F95] mb-6 max-w-2xl mx-auto">
              Our team of experts can design and implement tailored solutions
              for construction, security, lighting, or solar projects that meet
              your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/get-quote">
                <Button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full">
                  Request Quote
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  className="border-[#33BDFF] text-[#33BDFF] hover:bg-[#33BDFF] hover:text-white px-8 py-3 rounded-full"
                >
                  View All Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

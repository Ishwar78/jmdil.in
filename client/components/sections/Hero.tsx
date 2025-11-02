import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Phone, MessageCircle, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  const features = [
    "Construction & Infrastructure",
    "CCTV Security Solutions",
    "Street Lighting Systems",
    "Solar Energy Projects",
  ];

  return (
    <section className="relative bg-gradient-to-br from-[#105399] via-[#33BDFF] to-[#105399] min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-32 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-6">
              🏗️ Complete Infrastructure Solutions Provider
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building
              <span className="block text-[#FFE066]">Tomorrow's</span>
              <span className="block">Infrastructure</span>
            </h1>

            <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-lg">
              Delivering Energy, Security & Construction Excellence
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle
                    size={16}
                    className="text-[#FFE066] flex-shrink-0"
                  />
                  <span className="text-sm text-blue-100">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <a href="tel:+917419100032">
                <Button
                  size="lg"
                  className="bg-white text-[#105399] hover:bg-gray-100 px-6 py-4 rounded-full font-semibold w-full sm:w-auto"
                >
                  <Phone size={20} className="mr-2" />
                  Call Now (+91 7419193002)
                </Button>
              </a>
              <a href="https://wa.me/917419193002" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-[#25D366] text-white hover:bg-[#128C7E] px-6 py-4 rounded-full font-semibold w-full sm:w-auto"
                >
                  <MessageCircle size={20} className="mr-2" />
                  WhatsApp Now (+91 7419193002)
                </Button>
              </a>
              <a href="mailto:jmdinfinitylinks@gmail.com">
                {/* <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#105399] px-6 py-4 rounded-full font-semibold w-full sm:w-auto"
                >
                  <Mail size={20} className="mr-2" />
                  Email Us
                </Button> */}
              </a>
            </div>
            
            {/* Secondary CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/get-quote">
                <Button
                  size="lg"
                  className="bg-[#FFE066] text-[#105399] hover:bg-[#ffd633] px-8 py-4 rounded-full font-semibold"
                >
                  Get Free Quote Today
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
             <Link to="/clients">
  <Button
    size="lg"
    variant="outline"
    className="border-white !text-white hover:!bg-white hover:!text-[#105399] px-8 py-4 rounded-full font-semibold bg-transparent"
  >
    View Our Projects
  </Button>
</Link>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20">
              <div>
                <div className="text-3xl font-bold text-[#FFE066]">50+MWp</div>
                <div className="text-sm text-blue-100">   Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#FFE066]">100%</div>
                <div className="text-sm text-blue-100">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#FFE066]">24/7</div>
                <div className="text-sm text-blue-100">Support Available</div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              {/* Service Images Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* CCTV Camera Image */}
                <div className="relative overflow-hidden rounded-xl aspect-video group">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop&crop=focalpoint"
                    alt="CCTV Security Camera Installation"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 text-white">
                    <p className="text-sm font-semibold">CCTV Security</p>
                  </div>
                </div>

                {/* Street Light Image */}
                <div className="relative overflow-hidden rounded-xl aspect-video group">
                  <img
                    src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=400&h=250&fit=crop&crop=focalpoint"
                    alt="LED Street Lighting Solutions"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 text-white">
                    <p className="text-sm font-semibold">Street Lighting</p>
                  </div>
                </div>

                {/* Solar Panel Image */}
                <div className="relative overflow-hidden rounded-xl aspect-video group">
                  <img
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=250&fit=crop&crop=focalpoint"
                    alt="Solar Energy Solutions"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 text-white">
                    <p className="text-sm font-semibold">Solar Energy</p>
                  </div>
                </div>

                {/* Infrastructure Project Image */}
                <div className="relative overflow-hidden rounded-xl aspect-video group">
                  <img
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=250&fit=crop&crop=focalpoint"
                    alt="Infrastructure Projects"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 text-white">
                    <p className="text-sm font-semibold">Infrastructure</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={20} className="text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Quality Assured
                    </div>
                    <div className="text-sm text-gray-600">ISO Certified</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-[#FFE066] rounded-xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#105399] rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded"></div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      24/7 Support
                    </div>
                    <div className="text-sm text-gray-600">
                      Always Available
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

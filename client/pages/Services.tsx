import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import Services from "@/components/sections/Services";
import ProductsServices from "@/components/sections/ProductsServices";
import Expertise from "@/components/sections/Expertise";
import { Link } from "react-router-dom";
export default function ServicesPage() {
  const additionalServices = [
    {
      title: "R&D Services",
      description:
        "Research and Development for innovative solar technologies and solutions",
      features: [
        "Technology Innovation",
        "System Optimization",
        "Performance Analysis",
        "Future-ready Solutions",
      ],
    },
    {
      title: "Production and Quality Control",
      description:
        "High-quality manufacturing processes with rigorous quality control",
      features: [
        "Quality Assurance",
        "Manufacturing Excellence",
        "Component Testing",
        "ISO Compliance",
      ],
    },
    {
      title: "Products",
      description:
        "Complete range of solar products from panels to inverters and accessories",
      features: [
        "Solar Panels",
        "Inverters",
        "Mounting Systems",
        "Monitoring Solutions",
      ],
    },
    {
      title: "After-sales Services",
      description:
        "Comprehensive support and maintenance services post-installation",
      features: [
        "24/7 Support",
        "Preventive Maintenance",
        "Performance Monitoring",
        "Warranty Support",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-20">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Our Solar Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive solar EPC solutions from design to maintenance,
              delivering excellence at every step of your solar journey.
            </p>
          </div>
        </section>

        {/* Main Services Content */}
        <Services />

        {/* Products & Services Gallery */}
        <ProductsServices />

        {/* Additional Services */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                Complete Service Portfolio
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                Beyond installation, we provide comprehensive services covering
                the entire lifecycle of your solar investment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {additionalServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-[#F6F6F6] rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                >
                  <h3 className="text-2xl font-bold text-[#183351] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-[#757F95] mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center space-x-3 text-[#757F95]"
                      >
                        <div className="w-2 h-2 bg-[#33BDFF] rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Service Process */}
            <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold mb-4">Our Service Process</h3>
                <p className="text-blue-100 max-w-2xl mx-auto">
                  From initial consultation to long-term maintenance, we follow
                  a structured approach to ensure project success.
                </p>
              </div>

              <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#FFE066] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#105399] font-bold text-xl">1</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2">Consultation</h4>
                  <p className="text-sm text-blue-100">
                    Free site survey and energy assessment
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-[#FFE066] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#105399] font-bold text-xl">2</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2">Design</h4>
                  <p className="text-sm text-blue-100">
                    Custom system design and engineering
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-[#FFE066] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#105399] font-bold text-xl">3</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2">Installation</h4>
                  <p className="text-sm text-blue-100">
                    Professional installation and commissioning
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-[#FFE066] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#105399] font-bold text-xl">4</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2">Support</h4>
                  <p className="text-sm text-blue-100">
                    Ongoing maintenance and monitoring
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <Expertise />

        {/* Final CTA */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-[#183351] mb-6">
              Ready to Start Your Solar Project?
            </h2>
            <p className="text-lg text-[#757F95] mb-8 max-w-3xl mx-auto">
              Experience the JMD Infinity Links difference with our
              comprehensive solar services and expert team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
  to="/get-quote"
  className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block"
>
  Get Free Consultation
</Link>
              {/* <button className="border border-[#33BDFF] text-[#33BDFF] hover:bg-[#33BDFF] hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300">
                Download Brochure
              </button> */}
            </div>
          </div>
        </section>
      </main>

      <FloatingContact />
    </div>
  );
}

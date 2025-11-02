import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Camera,
  Lightbulb,
  Zap,
  Hammer,
  Shield,
  Sun,
  Wrench,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Building2 className="text-white" size={32} />,
      title: "Construction Services",
      description:
        "Complete construction solutions from residential buildings to commercial complexes with quality craftsmanship.",
      bgColor: "bg-[#105399]",
      features: [
        "Residential Construction",
        "Commercial Buildings",
        "Infrastructure Development",
      ],
      link: "/services/construction",
    },
      {
      icon: <Hammer className="text-white" size={32} />,
      title: "Project Management",
      description:
        "End-to-end project management ensuring timely delivery and quality execution across all services.",
      bgColor: "bg-[#105399]",
      features: ["Planning & Design", "Quality Control", "Timely Execution"],
      link: "/services/project-management",
    },{
      icon: <Sun className="text-white" size={32} />,
      title: "Solar Energy Solutions",
      description:
        "Complete solar power systems from residential rooftops to large-scale commercial installations.",
      bgColor: "bg-[#33BDFF]",
      features: [
        "Solar Panel Installation",
        "Grid Integration",
        "Energy Storage",
      ],
      link: "/services/solar",
    }, {
      icon: <Lightbulb className="text-white" size={32} />,
      title: "Street Lighting",
      description:
        "Modern LED street lighting solutions for roads, highways, and public spaces with energy efficiency.",
      bgColor: "bg-[#105399]",
      features: [
        "LED Street Lights",
        "Smart Lighting Controls",
        "Maintenance Services",
      ],
      link: "/services/street-light",
    },
    {
      icon: <Camera className="text-white" size={32} />,
      title: "CCTV Security Systems",
      description:
        "Advanced surveillance solutions with high-definition cameras and smart monitoring systems.",
      bgColor: "bg-[#33BDFF]",
      features: [
        "HD Camera Installation",
        "Remote Monitoring",
        "Access Control",
      ],
      link: "/services/cctv",
    },
   
    
  
    {
      icon: <Shield className="text-white" size={32} />,
      title: "Maintenance & Support",
      description:
        "Comprehensive maintenance services for all our installations with 24/7 technical support.",
      bgColor: "bg-[#33BDFF]",
      features: ["Regular Maintenance", "Emergency Support", "System Upgrades"],
      link: "/services/maintenance",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#33BDFF] font-semibold text-lg mb-4">
            Our Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
            Complete Infrastructure
            <span className="block text-[#33BDFF]">Solutions</span>
          </h2>
          <p className="text-lg text-[#757F95] max-w-3xl mx-auto leading-relaxed">
            From construction and security systems to street lighting and solar
            energy - we provide comprehensive infrastructure solutions for
            residential, commercial, and industrial projects.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Service Header */}
              <div className={`${service.bgColor} p-6`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                    {service.icon}
                  </div>
                  <ArrowRight
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    size={20}
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#33BDFF] rounded-full"></div>
                      <span className="text-[#757F95] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to={service.link}>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-[#33BDFF] group-hover:text-white group-hover:border-[#33BDFF] transition-all duration-300"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-[#F6F6F6] rounded-3xl p-12">
          <h3 className="text-3xl font-bold text-[#183351] mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-lg text-[#757F95] mb-8 max-w-2xl mx-auto">
            Whether it's construction, security systems, lighting, or solar -
            our expert team is ready to deliver professional solutions tailored
            to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/get-quote">
              <Button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full">
                Get Free Consultation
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
    </section>
  );
}

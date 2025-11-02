import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Factory,
  Zap,
  Building2,
  Truck,
  Hospital,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Industries() {
  const industries = [
    {
      icon: <Factory className="text-[#33BDFF]" size={48} />,
      title: "Industrial Solar",
      description:
        "Large-scale rooftop and ground-mounted solar systems for manufacturing facilities.",
      projects: "Multiple MW Projects",
      image: "manufacturing-bg",
    },
    {
      icon: <Building2 className="text-[#33BDFF]" size={48} />,
      title: "Commercial Buildings",
      description:
        "Cost-effective solar solutions for offices, malls, and commercial complexes.",
      projects: "Commercial Installations",
      image: "infrastructure-bg",
    },
    {
      icon: <GraduationCap className="text-[#33BDFF]" size={48} />,
      title: "Educational Institutions",
      description:
        "Solar installations for universities, schools, and educational campuses.",
      projects: "University Projects",
      image: "education-bg",
    },
    {
      icon: <Hospital className="text-[#33BDFF]" size={48} />,
      title: "Healthcare Facilities",
      description:
        "Reliable solar power solutions for hospitals and healthcare centers.",
      projects: "Healthcare Solar",
      image: "healthcare-bg",
    },
    {
      icon: <Zap className="text-[#33BDFF]" size={48} />,
      title: "Residential Solar",
      description:
        "Home solar systems with net metering and subsidy assistance.",
      projects: "Residential Rooftops",
      image: "energy-bg",
    },
    {
      icon: <Truck className="text-[#33BDFF]" size={48} />,
      title: "Agricultural Solar",
      description:
        "Solar pumping systems and agri-solar solutions for farmers.",
      projects: "Agri Solar Projects",
      image: "transport-bg",
    },
  ];

  return (
    <section className="py-20 bg-[#F6F6F6]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#33BDFF] font-semibold text-lg mb-4">
            Industries We Serve
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
            Solar Solutions Across
            <span className="block text-[#33BDFF]">Multiple Sectors</span>
          </h2>
          <p className="text-lg text-[#757F95] max-w-3xl mx-auto leading-relaxed">
            From residential rooftops to large-scale commercial installations,
            we deliver customized solar solutions for diverse industry needs.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Industry Image/Pattern */}
              <div className="h-48 bg-gradient-to-br from-[#105399] to-[#33BDFF] relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    {industry.icon}
                    <div className="mt-4">
                      <div className="text-sm font-medium opacity-90">
                        {industry.projects}
                      </div>
                      <div className="text-xs opacity-70">
                        Completed Successfully
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Pattern */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-[#FFE066]/20 rounded-full"></div>
              </div>

              {/* Industry Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#183351] mb-3 group-hover:text-[#33BDFF] transition-colors duration-300">
                  {industry.title}
                </h3>
                <p className="text-[#757F95] text-sm leading-relaxed mb-6">
                  {industry.description}
                </p>

                {/* <Button
                  variant="outline"
                  className="w-full group-hover:bg-[#33BDFF] group-hover:text-white group-hover:border-[#33BDFF] transition-all duration-300"
                >
                  View Case Studies
                  <ArrowRight size={16} className="ml-2" />
                </Button> */}
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Industry Impact</h3>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence across all
              industries we serve.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">500+</div>
              <div className="text-sm text-blue-100">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">50+</div>
              <div className="text-sm text-blue-100">Industry Partners</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">20+</div>
              <div className="text-sm text-blue-100">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">100%</div>
              <div className="text-sm text-blue-100">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold text-[#183351] mb-4">
            Is Your Industry Listed Here?
          </h3>
          <p className="text-lg text-[#757F95] mb-8 max-w-2xl mx-auto">
            Even if your industry isn't listed, our diverse expertise allows us
            to adapt and deliver solutions for unique challenges across any
            sector.
          </p>
         <Button
  asChild
  className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full"
>
  <Link to="/contact" aria-label="Discuss Your Industry Needs">
    Discuss Your Industry Needs
    <ArrowRight size={20} className="ml-2" />
  </Link>
</Button>

        </div>
      </div>
    </section>
  );
}

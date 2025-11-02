import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Expertise() {
  const expertisePoints = [
    {
      title: "Turnkey EPC Solutions",
      description:
        "Complete solar project execution from design to commissioning",
    },
    {
      title: "Custom System Design",
      description:
        "Tailored solar solutions for Residential, commercial, and Industrial needs",
    },
    {
      title: "Site Survey & Feasibility",
      description: "Accurate assessment for optimal system design",
    },
    {
      title: "High-Quality Procurement",
      description: "Sourcing Tier-1 solar modules, inverters, and components",
    },
    {
      title: "Skilled Engineering Team",
      description: "Experienced professionals ensuring precision and safety",
    },
    {
      title: "On-Time Project Delivery",
      description: "Timely execution with minimal downtime",
    },
    {
      title: "Compliance & Approvals",
      description:
        "Expertise in net metering, DISCOM liaison, and subsidy documentation",
    },
    {
      title: "Maintenance & AMC Services",
      description: "Long-term system care for peak performance",
    },
    {
      title: "Cost Optimization",
      description: "Value engineering for best ROI and system efficiency",
    },
  ];

  const serviceIcons = [
    {
      icon: "⚡",
      label: "EPC",
      description: "Engineering, Procurement & Construction",
    },
    { icon: "🔧", label: "O&M", description: "Operations & Maintenance" },
    {
      icon: "📊",
      label: "Project Development",
      description: "End-to-End Solutions",
    },
    { icon: "✅", label: "I&C", description: "Installation & Commissioning" },
  ];

  return (
    <section className="py-20 bg-[#F6F6F6]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#33BDFF] font-semibold text-lg mb-4">
            Our Expertise
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
            Comprehensive Solar
            <span className="block text-[#33BDFF]">
              Expertise & Capabilities
            </span>
          </h2>
          <p className="text-lg text-[#757F95] max-w-3xl mx-auto leading-relaxed">
            From initial design to long-term maintenance, we provide complete
            solar solutions with unmatched technical expertise and professional
            excellence.
          </p>
        </div>

        {/* Service Icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {serviceIcons.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-[#183351] mb-2">
                {service.label}
              </h3>
              <p className="text-sm text-[#757F95]">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Expertise Points */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div>
              <h3 className="text-3xl font-bold text-[#183351] mb-8">
                Why Choose JMD Infinity Links?
              </h3>
              <div className="space-y-6">
                {expertisePoints.slice(0, 5).map((point, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-6 h-6 bg-[#33BDFF] rounded-full flex items-center justify-center mt-1">
                      <CheckCircle size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#183351] mb-1">
                        {point.title}
                      </h4>
                      <p className="text-[#757F95] text-sm leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="mb-8">
                <div className="w-full h-64 bg-gradient-to-br from-[#105399] to-[#33BDFF] rounded-2xl flex items-center justify-center mb-6">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <div className="w-10 h-10 bg-[#FFE066] rounded-full"></div>
                    </div>
                    <p className="text-xl font-semibold">Solar Excellence</p>
                    <p className="text-sm opacity-80">
                      Professional • Reliable • Efficient
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {expertisePoints.slice(5).map((point, index) => (
                  <div key={index + 5} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-6 h-6 bg-[#33BDFF] rounded-full flex items-center justify-center mt-1">
                      <CheckCircle size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#183351] mb-1">
                        {point.title}
                      </h4>
                      <p className="text-[#757F95] text-sm leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-12 p-8 bg-[#F6F6F6] rounded-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h4 className="text-2xl font-bold text-[#183351] mb-4">
                  Ready to Experience Our Expertise?
                </h4>
                <p className="text-[#757F95] mb-6">
                  Get in touch with our solar experts for a customized solution
                  that meets your energy needs and budget.
                </p>
               <Button
  asChild
  className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full"
>
  <Link to="/contact" aria-label="Schedule Consultation">
    Schedule Consultation
    <ArrowRight size={20} className="ml-2" />
  </Link>
</Button>

              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h5 className="font-semibold text-[#183351] mb-4">
                  Contact Details
                </h5>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#757F95]">Phone:</span>
                    <span className="font-medium text-[#183351]">
                      7419193002
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#757F95]">Email:</span>
                    <span className="font-medium text-[#183351]">
                      jmdinfinitylinks@gmail.com
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#757F95]">Website:</span>
                    <span className="font-medium text-[#183351]">jmdil.in</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#757F95]">Address:</span>
                    <span className="font-medium text-[#183351] text-right">
                    
                      <br />
                      Delhi
                    </span>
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

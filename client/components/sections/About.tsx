import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Target, Zap } from "lucide-react";
import { Link } from "react-router-dom";


export default function About() {
  // ⬇️ Change this filename to whatever you placed in /public
  const aboutImage = "/solar.jpg";

  const highlights = [
    { icon: <Award className="text-[#33BDFF]" size={24} />, title: "Quality Assured", description: "Premium solar components with industry certifications" },
    { icon: <Users className="text-[#33BDFF]" size={24} />, title: "Expert Engineers", description: "Experienced professionals ensuring precision and safety" },
    { icon: <Target className="text-[#33BDFF]" size={24} />, title: "Turnkey Solutions", description: "Complete project execution from design to commissioning" },
    { icon: <Zap className="text-[#33BDFF]" size={24} />, title: "Solar Innovation", description: "Cutting-edge solar technology for maximum efficiency" },
  ];

  return (
    <section className="py-20 bg-[#F6F6F6]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="text-[#33BDFF] font-semibold text-lg mb-4">About JMD Infinity Links</div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
              Harnessing Solar Power with
              <span className="text-[#33BDFF]"> Precision & Innovation</span>
            </h2>

            <p className="text-lg text-[#757F95] mb-8 leading-relaxed">
              JMD Infinity Links is a forward-thinking solar energy company
              specializing in Engineering, Procurement, and Construction (EPC)
              services. With a mission to harness the power of the sun and turn
              it into sustainable energy solutions, we design and execute custom
              solar power projects for residential, commercial, and industrial
              clients.
            </p>

            <p className="text-lg text-[#757F95] mb-8 leading-relaxed">
              Driven by innovation and technical excellence, we leverage
              cutting-edge solar technology to maximize energy efficiency and
              returns on investment. Our rooftop systems, ground-mounted arrays,
              or off-grid solutions are tailored to meet your energy needs and
              budget.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#183351] mb-1">{item.title}</h4>
                    <p className="text-sm text-[#757F95] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
<Button asChild className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full font-semibold">
  <Link to="/about">
    Learn More About Us
    <ArrowRight size={20} className="ml-2" />
  </Link>
</Button>

          </div>

          {/* Visual */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative bg-white rounded-3xl p-8 shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={aboutImage}
                  alt="JMD Infinity Links team at work"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Soft gradient overlay so text stays readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6">
                  <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <div className="w-10 h-10 bg-[#FFE066] rounded-full" />
                  </div>
                  <p className="text-lg font-semibold">Our Team at Work</p>
                  <p className="text-sm opacity-90">Engineering the Future</p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl border border-gray-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#33BDFF] mb-1">EPC</div>
                <div className="text-sm text-[#757F95]">Specialist</div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-[#33BDFF] rounded-xl p-6 shadow-xl">
              <div className="text-center text-white">
                <div className="text-3xl font-bold mb-1">100+</div>
                <div className="text-sm opacity-90">Solar Projects</div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 -right-4 w-24 h-24 bg-[#FFE066] rounded-full opacity-20 -z-10" />
            <div className="absolute bottom-1/4 -left-8 w-32 h-32 bg-[#33BDFF] rounded-full opacity-10 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

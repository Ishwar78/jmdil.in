import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Target, Award, Globe } from "lucide-react";
import React from "react";
// top imports me add/ensure:
import { Link } from "react-router-dom";


/** Try /public/about.(webp|jpg|png), else fall back to placeholder */
function SmartBannerImg({ className }: { className?: string }) {
  const candidates = ["/about.webp", "/about.jpg", "/about.png"];
  const [idx, setIdx] = React.useState(0);
  const src = idx < candidates.length ? candidates[idx] : "/placeholder.svg";
  return (
    <img
      src={src}
      onError={() => setIdx((i) => i + 1)}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      className={className}
    />
  );
}

export default function About() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header with banner image and gradient overlay */}
        <section className="relative py-20 overflow-hidden">
          <SmartBannerImg className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#105399]/75 to-[#33BDFF]/75" />
          <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">
              About JMD Infinity Links
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover our commitment to harnessing solar power and creating
              sustainable energy solutions for a brighter future.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-[#183351] mb-6">
                  Our Solar Journey
                </h2>
                <p className="text-lg text-[#757F95] mb-6 leading-relaxed">
                  JMD Infinity Links is a forward-thinking solar energy company
                  specializing in Engineering, Procurement, and Construction
                  (EPC) services. With a mission to harness the power of the sun
                  and turn it into sustainable energy solutions, we design and
                  execute custom solar power projects for residential,
                  commercial, and industrial clients.
                </p>
                <p className="text-lg text-[#757F95] mb-8 leading-relaxed">
                  Driven by innovation and technical excellence, we leverage
                  cutting-edge solar technology to maximize energy efficiency
                  and returns on investment. Whether it's rooftop systems,
                  ground-mounted arrays, or off-grid solutions, every project is
                  tailored to meet the client's energy needs and budget.
                </p>
                <Button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full">
                  View Our Timeline
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </div>
              <div className="bg-gradient-to-br from-[#105399] to-[#33BDFF] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Company Overview</h3>
                <div className="space-y-4">
                  <div className="border-b border-white/20 pb-4">
                    <span className="text-sm opacity-80">Specialization</span>
                    <div className="text-xl font-semibold">
                      Solar EPC Services
                    </div>
                  </div>
                  <div className="border-b border-white/20 pb-4">
                    <span className="text-sm opacity-80">Headquarters</span>
                    <div className="text-xl font-semibold">Rohtak, Haryana</div>
                  </div>
                  <div className="border-b border-white/20 pb-4">
                    <span className="text-sm opacity-80">Projects</span>
                    <div className="text-xl font-semibold">
                      500+ kWp Installed
                    </div>
                  </div>
                  <div>
                    <span className="text-sm opacity-80">Service Areas</span>
                    <div className="text-xl font-semibold">Multiple States</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                Our Core Values
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                The principles that guide our work and define our commitment to
                excellence.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-[#33BDFF] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-[#183351] mb-4">
                  Our Mission
                </h3>
                <p className="text-[#757F95] leading-relaxed">
                  To deliver innovative engineering solutions that transform
                  industries and create sustainable value for our clients and
                  communities.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-[#105399] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-[#183351] mb-4">
                  Our Vision
                </h3>
                <p className="text-[#757F95] leading-relaxed">
                  To be the global leader in engineering excellence, pioneering
                  solutions that shape the future of industries worldwide.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-[#33BDFF] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-[#183351] mb-4">
                  Our Values
                </h3>
                <p className="text-[#757F95] leading-relaxed">
                  Integrity, innovation, excellence, and sustainability drive
                  everything we do, ensuring quality outcomes for all
                  stakeholders.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section Placeholder */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-[#183351] mb-6">
              Our Leadership Team
            </h2>
            <p className="text-lg text-[#757F95] mb-12 max-w-3xl mx-auto">
              Meet the experienced professionals who lead our organization with
              vision and expertise.
            </p>

            <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
              <Users size={48} className="mx-auto mb-6 opacity-80" />
              <h3 className="text-2xl font-bold mb-4">
                Leadership Team Profiles
              </h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Detailed leadership team information and profiles will be
                available soon. Our executives bring decades of industry
                experience and vision to drive our mission forward.
              </p>
              {/* <Button className="bg-white text-[#105399] hover:bg-gray-100">
                View Full Team
              </Button> */}
            </div>
          </div>
        </section>
      </main>
 <footer className="bg-[#183351] text-white py-12">
  <div className="max-w-7xl mx-auto px-4">
    <div className="grid md:grid-cols-4 gap-8">
      {/* Company Info */}
      <div>
        <img
          src="/jmd-logo.png"
          alt="JMD Infinity Links"
          className="h-12 w-auto mb-2"
        />
        <p className="text-gray-300 text-sm leading-relaxed mb-4">
          Professional infrastructure solutions company specializing in
          construction, CCTV security systems, street lighting, and solar
          energy projects. Building tomorrow's infrastructure today.
        </p>

        <div className="flex space-x-4">
          <a
            href="https://www.facebook.com/profile.php?id=61577954399212"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-[#33BDFF] rounded-full flex items-center justify-center hover:bg-[#105399] transition-colors"
          >
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/jmdinfinity"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-[#33BDFF] rounded-full flex items-center justify-center hover:bg-[#105399] transition-colors"
          >
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.435-3.378-1.378-.93-.943-1.378-2.081-1.378-3.378s.435-2.448 1.378-3.378c.943-.93 2.081-1.378 3.378-1.378s2.448.435 3.378 1.378c.93.943 1.378 2.081 1.378 3.378s-.435 2.448-1.378 3.378c-.943.93-2.081 1.378-3.378 1.378zm7.622 0c-1.297 0-2.448-.435-3.378-1.378-.93-.943-1.378-2.081-1.378-3.378s.435-2.448 1.378-3.378c.943-.93 2.081-1.378 3.378-1.378s2.448.435 3.378 1.378c.93.943 1.378 2.081 1.378 3.378s-.435 2.448-1.378 3.378c-.943.93-2.081 1.378-3.378 1.378z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-3 text-sm">
          <li>
            <Link
              to="/about"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Our Services
            </Link>
          </li>
          <li>
            <Link
              to="/industries"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Industries
            </Link>
          </li>
          <li>
            <Link
              to="/clients"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Our Clients
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="font-semibold text-lg mb-6">Our Services</h4>
        <ul className="space-y-3 text-sm">
          <li>
            <Link
              to="/services/construction"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Construction Services
            </Link>
          </li>
          <li>
            <Link
              to="/services/solar"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Solar Energy Solutions
            </Link>
          </li>
          <li>
            <Link
              to="/services/street-light"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Street Lighting
            </Link>
          </li>
          <li>
            <Link
              to="/services/project-management"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Project Management
            </Link>
          </li>
          <li>
            <Link
              to="/services/cctv"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              CCTV Security Systems
            </Link>
          </li>
          <li>
            <Link
              to="/services/maintenance"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-300 hover:text-[#33BDFF] transition-colors"
            >
              Maintenance & Support
            </Link>
          </li>
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h4 className="font-semibold text-lg mb-6">Contact Info</h4>
        <div className="space-y-3 text-sm">
          <div className="text-gray-300">
            <div className="font-medium text-white mb-1">Address</div>
            Delhi
          </div>
          <div className="text-gray-300">
            <div className="font-medium text-white mb-1">Phone</div>
            <a href="tel:+917419193002" className="hover:text-[#33BDFF] transition-colors">
              +91 7419193002
            </a>
          </div>
          <div className="text-gray-300">
            <div className="font-medium text-white mb-1">Email</div>
            <a href="mailto:jmdinfinitylinks@gmail.com" className="hover:text-[#33BDFF] transition-colors">
              jmdinfinitylinks@gmail.com
            </a>
          </div>
          <div className="text-gray-300">
            <div className="font-medium text-white mb-1">Website</div>
            <a
              href="https://www.jmdil.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#33BDFF] transition-colors"
            >
              www.jmdil.in
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-gray-700 mt-12 pt-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-300 text-sm">
          © 2024 JMD Infinity Links Private Limited. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm">
          <Link
            to="/privacy-policy"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-gray-300 hover:text-[#33BDFF] transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms-conditions"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-gray-300 hover:text-[#33BDFF] transition-colors"
          >
            Terms & Conditions
          </Link>
          <Link
            to="/get-quote"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-gray-300 hover:text-[#33BDFF] transition-colors"
          >
            Get a Quote
          </Link>
          <Link
            to="/contact"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-gray-300 hover:text-[#33BDFF] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  </div>
</footer>

      <FloatingContact />
    </div>
    
  );
}

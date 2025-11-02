// client/pages/services/Solar.tsx  (ya jis path par tumhari SolarServicesPage hai)
import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import { Sun, ArrowRight } from "lucide-react";
import React from "react";
// top imports me add/ensure:
import { Link } from "react-router-dom";

/** Try multiple image candidates sitting in /public */
function SmartBannerImg({ className }: { className?: string }) {
  const candidates = ["/solar.webp", "/solar.jpg", "/solar.png"];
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
      className={className ?? ""}
    />
  );
}

export default function SolarServicesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <FloatingContact />

      <main>
        {/* Header */}
        <section className="relative py-32 overflow-hidden">
          {/* Real banner image from /public */}
          <SmartBannerImg className="absolute inset-0 w-full h-full object-cover" />
          {/* Gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#105399]/70 to-[#33BDFF]/70" />

          <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
            <Sun className="w-20 h-20 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Solar Power Solutions</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Harness clean, renewable solar energy with our comprehensive EPC
              solutions for homes and businesses.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-bold text-[#183351] mb-6">
                  Complete Solar EPC Services
                </h2>
                <p className="text-lg text-[#757F95] leading-relaxed mb-6">
                  JMD Infinity Links offers end-to-end solar power solutions
                  including Engineering, Procurement, and Construction (EPC)
                  services. We design and install rooftop and ground-mounted
                  solar systems for residential, commercial, and industrial
                  clients across India.
                </p>
                <p className="text-lg text-[#757F95] leading-relaxed mb-6">
                  Our solar installations help you reduce electricity bills,
                  achieve energy independence, and contribute to environmental
                  sustainability. We use high-efficiency solar panels,
                  inverters, and mounting systems backed by comprehensive
                  warranties and after-sales support.
                </p>
                <p className="text-lg text-[#757F95] leading-relaxed">
                  With experience in over 500 successful solar projects
                  including universities, agricultural facilities, and
                  industrial complexes, we bring proven expertise to every
                  installation. Trust us to deliver reliable solar solutions
                  with maximum ROI.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#105399] to-[#33BDFF] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">What We Offer</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3" />
                    <span>Rooftop Solar Systems</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3" />
                    <span>Ground-Mounted Solar Plants</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3" />
                    <span>On-Grid & Off-Grid Solutions</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3" />
                    <span>Solar Water Pumps</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3" />
                    <span>Solar Battery Storage Systems</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3" />
                    <span>Monitoring & Maintenance</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3" />
                    <span>Government Subsidy Assistance</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center bg-[#F6F6F6] rounded-3xl p-12">
              <h3 className="text-3xl font-bold text-[#183351] mb-4">
                Go Solar, Save More
              </h3>
              <p className="text-lg text-[#757F95] mb-8 max-w-2xl mx-auto">
                Get a customized solar quote based on your energy needs. Start
                saving on electricity bills today!
              </p>
              <Link
                to="/get-quote"
                className="inline-flex items-center gap-2 bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
              >
                Get a Quote <ArrowRight className="w-5 h-5" />
              </Link>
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

    </div>
  );
}

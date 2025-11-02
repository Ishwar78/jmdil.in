import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import ClientLogos from "@/components/sections/ClientLogos";
import React from "react";
import { Link } from "react-router-dom";
// top imports me add/ensure:


/** Smart banner: tries multiple /public files then falls back */
function SmartBannerImg({ className }: { className?: string }) {
  const candidates = ["/our.webp", "/our.jpg", "/our.png"];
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

export default function Clients() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header with banner from /public/our.* */}
        <section className="relative py-20 overflow-hidden">
          <SmartBannerImg className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#105399]/70 to-[#33BDFF]/70" />

          <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Our Clients</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Trusted by leading organizations across industries who rely on our
              engineering excellence and proven track record.
            </p>
          </div>
        </section>

        {/* Client Logos */}
        <ClientLogos />

        {/* Testimonials Section */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                What Our Clients Say
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                Don't just take our word for it. Here's what our valued clients
                have to say about working with NVCTS.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  JMD Infinity Links delivered exceptional infrastructure solutions for our power plant. Their professional approach and technical expertise made all the difference in completing our project successfully.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#33BDFF] rounded-full flex items-center justify-center text-white font-bold">
                    VK
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">Vivek Kumar</div>
                    <div className="text-sm text-[#757F95]">NTPC</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Outstanding quality and timely execution. JMD Infinity Links has been instrumental in providing top-notch engineering solutions for our manufacturing facility.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#105399] rounded-full flex items-center justify-center text-white font-bold">
                    MS
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Mr. Sethe
                    </div>
                    <div className="text-sm text-[#757F95]">
                      Suprajit Engineering Limited
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Their innovative approach to solving complex engineering challenges has made them our preferred partner. Highly recommend for any infrastructure project.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#33BDFF] rounded-full flex items-center justify-center text-white font-bold">
                    GT
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Gaurav Tomar
                    </div>
                    <div className="text-sm text-[#757F95]">
                      Rugs Higgied Limited
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Excellent service and support throughout our project. JMD Infinity Links team demonstrated exceptional professionalism and expertise in every aspect.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#105399] rounded-full flex items-center justify-center text-white font-bold">
                    HS
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Hardeep Sandhu
                    </div>
                    <div className="text-sm text-[#757F95]">
                      MJ Associates
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  JMD Infinity Links provided comprehensive solutions for our cold storage facility. Their technical knowledge and commitment to quality is outstanding.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#33BDFF] rounded-full flex items-center justify-center text-white font-bold">
                    R
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Rakesh
                    </div>
                    <div className="text-sm text-[#757F95]">
                      Roshan Frozen and Cold Storage
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Reliable and efficient engineering services. JMD Infinity Links has been a trusted partner for our infrastructure development projects.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#105399] rounded-full flex items-center justify-center text-white font-bold">
                    V
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Vishvendra
                    </div>
                    <div className="text-sm text-[#757F95]">
                      Lucifer Bikes Private Limited
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Professional team with deep industry knowledge. Their solutions have helped us achieve our business objectives efficiently and effectively.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#33BDFF] rounded-full flex items-center justify-center text-white font-bold">
                    D
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Dinesh
                    </div>
                    <div className="text-sm text-[#757F95]">
                      Hiron Preston Pvt. Ltd.
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Exceptional quality of work and attention to detail. JMD Infinity Links has been instrumental in transforming our facility with their innovative solutions.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#105399] rounded-full flex items-center justify-center text-white font-bold">
                    MV
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Mr. Vikas
                    </div>
                    <div className="text-sm text-[#757F95]">
                      Vikas Home Furnishing
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partnership CTA */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">
                Join Our Family of Satisfied Clients
              </h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Ready to experience the NVCTS difference? Let's discuss how we
                can help you achieve your engineering goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-[#105399] hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-all duration-300">
                 <Link
    to="/get-quote"
    className="bg-white text-[#105399] hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block text-center"
  >
    Start Your Project
  </Link>
                </button>
                <button className="border border-white text-white hover:bg-white hover:text-[#105399] px-8 py-3 rounded-full font-semibold transition-all duration-300">
              <Link
    to="/contact"
    className=""
  >
    Schedule Consultation
  </Link>
                </button>
              </div>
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

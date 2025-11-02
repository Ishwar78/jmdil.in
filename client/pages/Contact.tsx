import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import ContactForm from "@/components/sections/ContactForm";
import React from "react";
// top imports me add/ensure:
import { Link } from "react-router-dom";


/** Smart banner: tries multiple /public files, then falls back */
function SmartBannerImg({ className }: { className?: string }) {
  const candidates = ["/contact.webp", "/contact.jpg", "/contact.png"];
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

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header with banner from /public/contact.* */}
        <section className="relative py-20 overflow-hidden">
          <SmartBannerImg className="absolute inset-0 w-full h-full object-cover" />
          {/* Readability overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#105399]/70 to-[#33BDFF]/70" />

          <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Ready to start your next engineering project? Get in touch with
              our team of experts today.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <ContactForm />

        {/* Map Section */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                Find Us
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                Visit our office or reach out through any of our communication
                channels.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Google Map */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3497.234!2d76.589!3d28.894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDUzJzM4LjQiTiA3NsKwMzUnMjAuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JMD Infinity Links Location"
              ></iframe>

              {/* Office Information */}
              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Office Hours
                    </h4>
                    <p className="text-[#757F95] text-sm">
                      Monday - Friday: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-[#757F95] text-sm">
                      Saturday: 9:00 AM - 2:00 PM
                    </p>
                    <p className="text-[#757F95] text-sm">Sunday: Closed</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Emergency Support
                    </h4>
                    <p className="text-[#757F95] text-sm">24/7 Emergency Line:</p>
                    <p className="text-[#33BDFF] font-semibold">+91 7419193002</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Contact Information
                    </h4>
                    <p className="text-[#757F95] text-sm">
                      Phone: +91 7419193002
                    </p>
                    <p className="text-[#757F95] text-sm">
                      Email: jmdinfinitylinks@gmail.com
                    </p>
                    <p className="text-[#757F95] text-sm">Web: www.jmdil.in</p>
                  </div>
                </div>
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
            <Link to="/about" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/services" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              Our Services
            </Link>
          </li>
          <li>
            <Link to="/industries" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              Industries
            </Link>
          </li>
          <li>
            <Link to="/clients" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              Our Clients
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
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
            <Link to="/services/construction" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              Construction Services
            </Link>
          </li>
          <li>
            <Link to="/services/solar" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              Solar Energy Solutions
            </Link>
          </li>
          <li>
            <Link to="/services/street-light" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              Street Lighting
            </Link>
          </li>
          <li>
            <Link to="/services/project-management" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              Project Management
            </Link>
          </li>
          <li>
            <Link to="/services/cctv" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
              CCTV Security Systems
            </Link>
          </li>
          <li>
            <Link to="/services/maintenance" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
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
          <Link to="/privacy-policy" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms-conditions" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
            Terms & Conditions
          </Link>
          <Link to="/get-quote" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
            Get a Quote
          </Link>
          <Link to="/contact" className="text-gray-300 hover:text-[#33BDFF] transition-colors">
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

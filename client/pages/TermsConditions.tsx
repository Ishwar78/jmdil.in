import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
// top imports me add/ensure:
import { Link } from "react-router-dom";

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <FloatingContact />

      <main>
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-20">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Terms & Conditions</h1>
            <p className="text-xl text-blue-100">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-[#183351] mb-4">Agreement to Terms</h2>
              <p className="text-[#757F95] mb-6">
                By accessing or using the website www.jmdil.in and services provided by 
                JMD Infinity Links, you agree to be bound by these Terms and Conditions. 
                If you disagree with any part of these terms, please do not use our website or services.
              </p>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Services</h2>
              <p className="text-[#757F95] mb-4">
                JMD Infinity Links provides the following services:
              </p>
              <ul className="list-disc pl-6 text-[#757F95] mb-6 space-y-2">
                <li>Construction and infrastructure services</li>
                <li>CCTV camera installation and security systems</li>
                <li>Street light installation and maintenance</li>
                <li>Solar power solutions and EPC services</li>
              </ul>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Service Terms</h2>
              <p className="text-[#757F95] mb-6">
                All services are subject to availability and acceptance by JMD Infinity Links. 
                Project timelines, costs, and specifications will be provided in individual 
                quotations and contracts. We reserve the right to modify or discontinue services 
                with prior notice.
              </p>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Quotations and Payments</h2>
              <p className="text-[#757F95] mb-6">
                Quotations provided are valid for 30 days unless otherwise specified. Payment 
                terms will be outlined in individual project agreements. We reserve the right 
                to modify pricing based on market conditions and project requirements.
              </p>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Warranties</h2>
              <p className="text-[#757F95] mb-6">
                Warranty terms vary by service and will be specified in project contracts. 
                We provide warranties on workmanship and materials as per industry standards. 
                Manufacturer warranties on equipment and components are passed through to clients.
              </p>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Limitation of Liability</h2>
              <p className="text-[#757F95] mb-6">
                JMD Infinity Links shall not be liable for any indirect, incidental, special, 
                or consequential damages arising from the use of our services. Our total 
                liability shall not exceed the amount paid for the specific service in question.
              </p>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Intellectual Property</h2>
              <p className="text-[#757F95] mb-6">
                All content on this website, including text, graphics, logos, and images, 
                is the property of JMD Infinity Links and protected by copyright laws. 
                Unauthorized use is prohibited.
              </p>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Governing Law</h2>
              <p className="text-[#757F95] mb-6">
                These terms are governed by the laws of India. Any disputes shall be subject 
                to the exclusive jurisdiction of courts in Rohtak, Haryana.
              </p>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Contact Information</h2>
              <p className="text-[#757F95] mb-2">
                For questions about these Terms & Conditions, please contact us:
              </p>
              <div className="text-[#757F95] mb-6">
                <p>Email: jmdinfinitylinks@gmail.com</p>
                <p>Phone: +91 7419193002</p>
                <p>Address: 1266, Sector 4 Extension, Rohtak - 124001, Haryana</p>
                <p>Website: www.jmdil.in</p>
              </div>

              <h2 className="text-3xl font-bold text-[#183351] mb-4 mt-8">Changes to Terms</h2>
              <p className="text-[#757F95] mb-6">
                We reserve the right to modify these terms at any time. Changes will be 
                effective immediately upon posting to the website. Continued use of our 
                services constitutes acceptance of modified terms.
              </p>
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

import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import ProductsServices from "@/components/sections/ProductsServices";
import Expertise from "@/components/sections/Expertise";
import Portfolio from "@/components/sections/Portfolio";
import Industries from "@/components/sections/Industries";
import ClientLogos from "@/components/sections/ClientLogos";
import ContactForm from "@/components/sections/ContactForm";
// top imports me add/ensure:
import { Link } from "react-router-dom";


export default function Index() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <Hero />
        <About />
        <Services />
        <ProductsServices />
        <Expertise />
        <Portfolio />
        <Industries />
        <ClientLogos />
        <ContactForm />
      </main>

      <FloatingContact />

      {/* Footer */}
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

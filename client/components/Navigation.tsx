import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  ChevronDown,
  Youtube,
} from "lucide-react";
 
export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/industries", label: "Industries" },
    { path: "/clients", label: "Clients" },
    { path: "/contact", label: "Contact" },
  ];

  const serviceItems = [
    { path: "/services/construction", label: "Construction Services" },
    { path: "/services/solar", label: "Solar Energy Solutions" },
    { path: "/services/street-light", label: "Street Lighting" },
    { path: "/services/project-management", label: "Project Management" },
    { path: "/services/cctv", label: "CCTV Security Systems" },
    { path: "/services/maintenance", label: "Maintenance & Support" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-[#105399] text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>+91 7419193002</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={14} />
              <span>jmdinfinitylinks@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={14} />
              <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span>Follow Us:</span>
            <div className="flex space-x-2">
              <a
                href="https://www.facebook.com/profile.php?id=61577954399212"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://www.instagram.com/jmdinfinity"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://www.youtube.com/channel/UC27sDxouVAg0Q4TMX6ynENg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Youtube size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
           <Link to="/" className="flex items-center space-x-5">
  <img
    src="/jmd-logo.png"
    alt="JMD Infinity Links"
    className="h-[5rem] w-auto"
  />
</Link>


            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? "text-[#33BDFF] border-b-2 border-[#33BDFF] pb-1"
                      : "text-[#183351] hover:text-[#33BDFF]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Services Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button className="font-medium text-[#183351] hover:text-[#33BDFF] transition-colors duration-200 flex items-center space-x-1">
                  <span>Our Services</span>
                  <ChevronDown size={16} />
                </button>
                {isServicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg py-2 z-50">
                    {serviceItems.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block px-4 py-3 text-[#183351] hover:bg-[#F6F6F6] hover:text-[#33BDFF] transition-colors"
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/get-quote">
                <Button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-6 py-2 rounded-full">
                  Get Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-3 px-4 font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? "text-[#33BDFF] bg-blue-50"
                      : "text-[#183351] hover:text-[#33BDFF] hover:bg-gray-50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Services Menu */}
              <div className="py-3 px-4">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center justify-between w-full font-medium text-[#183351]"
                >
                  <span>Our Services</span>
                  <ChevronDown size={16} className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="mt-2 ml-4 space-y-2">
                    {serviceItems.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block py-2 text-sm text-[#757F95] hover:text-[#33BDFF]"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="px-4 pt-4">
                <Link to="/get-quote" className="block">
                  <Button className="w-full bg-[#33BDFF] hover:bg-[#105399] text-white py-2 rounded-full">
                    Get Quote
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

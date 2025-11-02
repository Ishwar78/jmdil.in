import { useState } from "react";
import { Phone, MessageCircle, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    {
      icon: <Phone size={20} />,
      label: "Call Us Now",
      href: "tel:+917419193002",
      className: "bg-green-500 hover:bg-green-600",
    },
    {
      icon: <MessageCircle size={20} />,
      label: "WhatsApp Now",
      href: "https://wa.me/917419193002",
      className: "bg-green-500 hover:bg-green-600",
    },
    {
      icon: <Mail size={20} />,
      label: "Email Us",
      href: "mailto:jmdinfinitylinks@gmail.com",
      className: "bg-blue-500 hover:bg-blue-600",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Contact Options */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 flex flex-col space-y-3 mb-2">
          {contactOptions.map((option, index) => (
            <a
              key={index}
              href={option.href}
              target={option.href.startsWith("http") ? "_blank" : undefined}
              rel={
                option.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className={`${option.className} text-white p-3 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 flex items-center space-x-2 min-w-max`}
            >
              {option.icon}
              <span className="hidden sm:inline text-sm font-medium">
                {option.label}
              </span>
            </a>
          ))}
        </div>
      )}

      {/* Main Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 ${
          isOpen
            ? "bg-red-500 hover:bg-red-600"
            : "bg-[#33BDFF] hover:bg-[#105399]"
        }`}
      >
        {isOpen ? <X size={24} /> : <Phone size={24} />}
      </Button>
    </div>
  );
}

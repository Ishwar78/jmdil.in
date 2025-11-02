import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          page_source: window.location.pathname,
        }),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="text-[#33BDFF]" size={24} />,
      title: "Phone Number",
      details: ["+91 7419193002"],
      action: "Call Us Now",
      link: "tel:+91 7419193002",
    },
    {
      icon: <Mail className="text-[#33BDFF]" size={24} />,
      title: "Email Address",
      details: ["jmdinfinitylinks@gmail.com", "Website: www.jmdil.in"],
      action: "Send Email",
      link: "mailto:jmdinfinitylinks@gmail.com",
    },
    {
      icon: <MapPin className="text-[#33BDFF]" size={24} />,
      title: "Office Location",
      details: ["Delhi"],
      action: "Get Directions", 
      link: "#",
    },
    {
      icon: <Clock className="text-[#33BDFF]" size={24} />,
      title: "Working Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 2:00 PM"],
      action: "Schedule Meeting",
      link: "#",
    },
  ];

  const services = [
    "Residential Solar System",
    "Commercial Solar Installation",
    "Industrial Solar Project",
    "Agricultural Solar Solutions",
    "Solar Maintenance & AMC",
    "Site Survey & Feasibility",
    "Net Metering Assistance",
    "Other",
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#F6F6F6] to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#33BDFF] font-semibold text-lg mb-4">
            Get In Touch
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
            Let's Discuss Your
            <span className="block text-[#33BDFF]">Solar Project</span>
          </h2>
          <p className="text-lg text-[#757F95] max-w-3xl mx-auto leading-relaxed">
            Ready to harness solar power? Contact us today for a free
            consultation and site assessment to discover the perfect solar
            solution for your needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-[#183351] mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#183351] mb-2">
                        {info.title}
                      </h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-[#757F95] text-sm mb-1">
                          {detail}
                        </p>
                      ))}
                      <a href={info.link} className="text-[#33BDFF] text-sm font-medium hover:underline mt-2 inline-block">
                        {info.action}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Contact CTA */}
            {/* <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-2xl p-6 text-white mt-8">
              <h4 className="font-bold text-lg mb-2">
                Need Immediate Assistance?
              </h4>
              <p className="text-blue-100 text-sm mb-4">
                Our team is available for urgent inquiries and emergency
                support.
              </p>
              <Button className="bg-white text-[#105399] hover:bg-gray-100 w-full">
                Call Emergency Line
              </Button>
            </div> */}


            <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-2xl p-6 text-white mt-8">
  <h4 className="font-bold text-lg mb-2">Need Immediate Assistance?</h4>
  <p className="text-blue-100 text-sm mb-4">
    Our team is available for urgent inquiries and emergency support.
  </p>

  <a href="tel:+917419193002" className="block">
    <Button className="bg-white text-[#105399] hover:bg-gray-100 w-full">
      Call Emergency Line
    </Button>
  </a>
</div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <h3 className="text-2xl font-bold text-[#183351] mb-8">
                Send Us a Message
              </h3>

              {isSubmitted && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center space-x-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-green-800 font-medium">
                    Thank you for contacting JMD Infinity Links – our team will get back to you shortly.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#183351] mb-2">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="border-gray-300 focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#183351] mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="border-gray-300 focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                    />
                  </div>
                </div>

                {/* Phone and Subject */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#183351] mb-2">
                      Phone Number *
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                      className="border-gray-300 focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#183351] mb-2">
                      Subject
                    </label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Enter subject (optional)"
                      className="border-gray-300 focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-[#183351] mb-2">
                    Project Details *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project requirements, timeline, and any specific needs..."
                    rows={5}
                    required
                    className="border-gray-300 focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-[#33BDFF] hover:bg-[#105399] text-white py-3 rounded-lg font-semibold text-lg"
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle size={20} className="mr-2" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={20} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="text-sm text-[#757F95] text-center">
                  By submitting this form, you agree to our privacy policy and
                  terms of service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

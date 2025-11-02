import { useState } from "react";
import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Sun, Calculator, FileText, Phone } from "lucide-react";
// top imports me add/ensure:
import { Link } from "react-router-dom";


export default function GetQuote() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",

    // Project Details
    projectType: "",
    propertyType: "",
    roofType: "",
    roofArea: "",
    avgElectricityBill: "",
    energyRequirement: "",

    // Additional Details
    timeframe: "",
    budget: "",
    hasSubsidy: "",
    additionalRequirements: "",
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
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.projectType || 'Get Quote Request',
          message: `
Project Type: ${formData.projectType}
Property Type: ${formData.propertyType}
Roof Type: ${formData.roofType}
Roof Area: ${formData.roofArea} sq ft
Avg Electricity Bill: ${formData.avgElectricityBill}
Energy Requirement: ${formData.energyRequirement} kW
Address: ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}
Timeframe: ${formData.timeframe}
Budget: ${formData.budget}
Subsidy Interest: ${formData.hasSubsidy}
Additional Requirements: ${formData.additionalRequirements}
          `,
          page_source: 'Get Quote Form',
        }),
      });

      const data = await response.json();
      if (data.success) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setCurrentStep(1);
          setFormData({
            name: "",
            email: "",
            phone: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
            projectType: "",
            propertyType: "",
            roofType: "",
            roofArea: "",
            avgElectricityBill: "",
            energyRequirement: "",
            timeframe: "",
            budget: "",
            hasSubsidy: "",
            additionalRequirements: "",
          });
        }, 5000);
      }
    } catch (error) {
      console.error('Error submitting quote:', error);
      alert('Failed to submit quote. Please try again.');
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

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const steps = [
    { number: 1, title: "Personal Info", icon: <FileText size={20} /> },
    { number: 2, title: "Project Details", icon: <Calculator size={20} /> },
    { number: 3, title: "Requirements", icon: <Sun size={20} /> },
  ];

  const benefits = [
    "Free Site Survey & Assessment",
    "Customized Solar Solution Design",
    "Competitive Pricing & Financing Options",
    "Government Subsidy Assistance",
    "25-Year Performance Warranty",
    "Professional Installation & Commissioning",
    "Comprehensive AMC Support",
    "Net Metering Setup Assistance",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main>
        {/* Header */}
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-16">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Get Your Free Solar Quote
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Take the first step towards energy independence. Get a
              personalized solar solution designed specifically for your needs
              with no obligation.
            </p>
          </div>
        </section>

        {/* Benefits Banner */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[#183351] mb-4">
                What's Included in Your Quote
              </h2>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {benefits.slice(0, 4).map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 bg-[#F6F6F6] p-4 rounded-lg"
                >
                  <CheckCircle
                    className="text-[#33BDFF] flex-shrink-0"
                    size={20}
                  />
                  <span className="text-[#183351] font-medium text-sm">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Form */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form Section */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  {/* Progress Steps */}
                  <div className="flex items-center justify-between mb-8">
                    {steps.map((step) => (
                      <div key={step.number} className="flex items-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            currentStep >= step.number
                              ? "bg-[#33BDFF] text-white"
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {currentStep > step.number ? (
                            <CheckCircle size={20} />
                          ) : (
                            step.icon
                          )}
                        </div>
                        <div className="ml-3 hidden sm:block">
                          <div
                            className={`font-medium ${
                              currentStep >= step.number
                                ? "text-[#33BDFF]"
                                : "text-gray-600"
                            }`}
                          >
                            Step {step.number}
                          </div>
                          <div className="text-sm text-gray-600">
                            {step.title}
                          </div>
                        </div>
                        {step.number < steps.length && (
                          <div
                            className={`hidden sm:block w-16 h-1 mx-4 ${
                              currentStep > step.number
                                ? "bg-[#33BDFF]"
                                : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {isSubmitted && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-center">
                      <CheckCircle
                        className="text-green-600 mx-auto mb-4"
                        size={48}
                      />
                      <h3 className="text-lg font-bold text-green-800 mb-2">
                        Quote Request Submitted!
                      </h3>
                      <p className="text-green-700">
                        Thank you for contacting JMD Infinity Links – our team will get back to you shortly.
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 1: Personal Information */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-[#183351] mb-6">
                          Personal Information
                        </h3>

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
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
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
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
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
                            placeholder="Enter your email address"
                            required
                            className="border-gray-300 focus:border-[#33BDFF]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Property Address *
                          </label>
                          <Textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your complete address"
                            rows={3}
                            required
                            className="border-gray-300 focus:border-[#33BDFF]"
                          />
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              City *
                            </label>
                            <Input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleChange}
                              placeholder="City"
                              required
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              State *
                            </label>
                            <select
                              name="state"
                              value={formData.state}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select State</option>
                              <option value="Haryana">Haryana</option>
                              <option value="Punjab">Punjab</option>
                              <option value="Delhi">Delhi</option>
                              <option value="Uttar Pradesh">
                                Uttar Pradesh
                              </option>
                              <option value="Rajasthan">Rajasthan</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              PIN Code *
                            </label>
                            <Input
                              type="text"
                              name="pincode"
                              value={formData.pincode}
                              onChange={handleChange}
                              placeholder="PIN Code"
                              required
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Project Details */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-[#183351] mb-6">
                          Project Details
                        </h3>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Project Type *
                            </label>
                            <select
                              name="projectType"
                              value={formData.projectType}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Project Type</option>
                              <option value="Residential Solar">
                                Residential Solar System
                              </option>
                              <option value="Commercial Solar">
                                Commercial Solar Installation
                              </option>
                              <option value="Industrial Solar">
                                Industrial Solar Project
                              </option>
                              <option value="Agricultural Solar">
                                Agricultural Solar Solutions
                              </option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Property Type *
                            </label>
                            <select
                              name="propertyType"
                              value={formData.propertyType}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Property Type</option>
                              <option value="Individual House">
                                Individual House
                              </option>
                              <option value="Apartment">Apartment</option>
                              <option value="Villa">Villa</option>
                              <option value="Office Building">
                                Office Building
                              </option>
                              <option value="Factory">Factory</option>
                              <option value="Warehouse">Warehouse</option>
                              <option value="Farm">Farm</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Roof Type *
                            </label>
                            <select
                              name="roofType"
                              value={formData.roofType}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Roof Type</option>
                              <option value="RCC (Concrete)">
                                RCC (Concrete)
                              </option>
                              <option value="Tin Sheet">Tin Sheet</option>
                              <option value="Tile Roof">Tile Roof</option>
                              <option value="Asbestos">Asbestos</option>
                              <option value="Ground Mount">Ground Mount</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Available Roof Area (sq ft)
                            </label>
                            <Input
                              type="number"
                              name="roofArea"
                              value={formData.roofArea}
                              onChange={handleChange}
                              placeholder="Enter roof area in sq ft"
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Average Monthly Electricity Bill (₹) *
                            </label>
                            <select
                              name="avgElectricityBill"
                              value={formData.avgElectricityBill}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Bill Range</option>
                              <option value="₹0 - ₹2,000">₹0 - ₹2,000</option>
                              <option value="₹2,000 - ₹5,000">
                                ₹2,000 - ₹5,000
                              </option>
                              <option value="₹5,000 - ₹10,000">
                                ₹5,000 - ₹10,000
                              </option>
                              <option value="₹10,000 - ₹20,000">
                                ₹10,000 - ₹20,000
                              </option>
                              <option value="₹20,000+">₹20,000+</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Required System Capacity (kW)
                            </label>
                            <Input
                              type="number"
                              name="energyRequirement"
                              value={formData.energyRequirement}
                              onChange={handleChange}
                              placeholder="e.g., 5 kW"
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Additional Requirements */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-[#183351] mb-6">
                          Additional Requirements
                        </h3>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Installation Timeframe
                            </label>
                            <select
                              name="timeframe"
                              value={formData.timeframe}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Timeframe</option>
                              <option value="Immediate (Within 1 month)">
                                Immediate (Within 1 month)
                              </option>
                              <option value="1-3 months">1-3 months</option>
                              <option value="3-6 months">3-6 months</option>
                              <option value="6+ months">6+ months</option>
                              <option value="Just exploring">
                                Just exploring
                              </option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Budget Range (₹)
                            </label>
                            <select
                              name="budget"
                              value={formData.budget}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Budget Range</option>
                              <option value="₹0 - ₹1 Lakh">₹0 - ₹1 Lakh</option>
                              <option value="₹1 - ₹3 Lakh">₹1 - ₹3 Lakh</option>
                              <option value="₹3 - ₹5 Lakh">₹3 - ₹5 Lakh</option>
                              <option value="₹5 - ₹10 Lakh">
                                ₹5 - ₹10 Lakh
                              </option>
                              <option value="₹10 Lakh+">₹10 Lakh+</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Government Subsidy Interest
                          </label>
                          <select
                            name="hasSubsidy"
                            value={formData.hasSubsidy}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                          >
                            <option value="">Select Option</option>
                            <option value="Yes, please help with subsidy">
                              Yes, please help with subsidy
                            </option>
                            <option value="No, I'll handle it myself">
                              No, I'll handle it myself
                            </option>
                            <option value="Not sure, need guidance">
                              Not sure, need guidance
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Additional Requirements
                          </label>
                          <Textarea
                            name="additionalRequirements"
                            value={formData.additionalRequirements}
                            onChange={handleChange}
                            placeholder="Any specific requirements, questions, or additional information you'd like to share..."
                            rows={4}
                            className="border-gray-300 focus:border-[#33BDFF]"
                          />
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6">
                      {currentStep > 1 && (
                        <Button
                          type="button"
                          onClick={prevStep}
                          variant="outline"
                          className="border-[#33BDFF] text-[#33BDFF] hover:bg-[#33BDFF] hover:text-white"
                        >
                          Previous
                        </Button>
                      )}
                      {currentStep < 3 ? (
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="bg-[#33BDFF] hover:bg-[#105399] text-white ml-auto"
                        >
                          Next Step
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="bg-[#33BDFF] hover:bg-[#105399] text-white ml-auto"
                          disabled={isSubmitted}
                        >
                          {isSubmitted
                            ? "Quote Submitted!"
                            : "Get My Free Quote"}
                        </Button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Info Section */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold text-[#183351] mb-6">
                    Why Choose JMD Infinity Links?
                  </h3>

                  <div className="space-y-6">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle
                          className="text-[#33BDFF] flex-shrink-0 mt-1"
                          size={20}
                        />
                        <span className="text-[#757F95]">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-[#F6F6F6] rounded-lg">
                    <h4 className="font-bold text-[#183351] mb-4">
                      Need Help?
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Phone className="text-[#33BDFF]" size={20} />
                        <span className="text-[#757F95]">+91 7419193002</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="text-[#33BDFF]" size={20} />
                        <span className="text-[#757F95]">
                          jmdinfinitylinks@gmail.com
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-[#757F95] mt-4">
                      Our solar experts are available to help you with any
                      questions about your solar project.
                    </p>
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

import { RequestHandler } from "express";
import { Enquiry } from "../models/Enquiry";
import { sendEnquiryEmail } from "../utils/email";

export const submitEnquiry: RequestHandler = async (req, res) => {
  try {
    const { name, email, phone, subject, message, page_source } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const enquiry = new Enquiry({
      name,
      email,
      phone,
      subject: subject || "",
      message,
      page_source: page_source || "Contact Form",
    });

    await enquiry.save();

    await sendEnquiryEmail({
      name,
      email,
      phone,
      subject,
      message,
      page_source: page_source || "Contact Form",
    });

    res.json({
      success: true,
      message:
        "Thank you for contacting JMD Infinity Links – our team will get back to you shortly.",
    });
  } catch (error) {
    console.error("Error submitting enquiry:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit enquiry. Please try again.",
    });
  }
};

export const getAllEnquiries: RequestHandler = async (_req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ timestamp: -1 });
    res.json({ success: true, data: enquiries });
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch enquiries",
    });
  }
};

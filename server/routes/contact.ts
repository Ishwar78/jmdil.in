import { RequestHandler } from "express";
import { ContactInfo } from "../models/ContactInfo";

export const getContactInfo: RequestHandler = async (_req, res) => {
  try {
    let contactInfo = await ContactInfo.findOne();

    if (!contactInfo) {
      contactInfo = new ContactInfo();
      await contactInfo.save();
    }

    res.json({ success: true, data: contactInfo });
  } catch (error) {
    console.error("Error fetching contact info:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch contact information",
    });
  }
};

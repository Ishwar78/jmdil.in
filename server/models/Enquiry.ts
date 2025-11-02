import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    default: "",
  },
  message: {
    type: String,
    required: true,
  },
  page_source: {
    type: String,
    default: "Contact Form",
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export const Enquiry = mongoose.model("Enquiry", enquirySchema);

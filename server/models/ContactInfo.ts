import mongoose from "mongoose";

const contactInfoSchema = new mongoose.Schema({
  address: {
    type: String,
    default: "1266, Sector 4 Extension, Rohtak - 124001, Haryana",
  },
  phone_primary: {
    type: String,
    default: "+91 7419100032",
  },
  phone_secondary: {
    type: String,
    default: "+91 7419193002",
  },
  email: {
    type: String,
    default: "jmdinfinitylinks@gmail.com",
  },
  whatsapp_number: {
    type: String,
    default: "+91 7419100032",
  },
  social_links: {
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
    linkedin: { type: String, default: "" },
  },
});

export const ContactInfo = mongoose.model("ContactInfo", contactInfoSchema);

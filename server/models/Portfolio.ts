import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
  project_title: {
    type: String,
    required: true,
  },
  client_name: {
    type: String,
    default: "",
  },
  logo_url: {
    type: String,
    default: "",
  },
  category: {
    type: String,
    required: true,
  },
  image_url: {
    type: String,
    default: "",
  },
  short_description: {
    type: String,
    default: "",
  },
  full_description: {
    type: String,
    default: "",
  },
  location: {
    type: String,
    default: "",
  },
  completion_date: {
    type: String,
    default: "",
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    default: 0,
  },
  status: {
    type: Boolean,
    default: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

export const Portfolio = mongoose.model("Portfolio", portfolioSchema);

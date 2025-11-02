import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  service_title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  icon_url: {
    type: String,
    default: "",
  },
  header_image: {
    type: String,
    default: "",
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

export const Service = mongoose.model("Service", serviceSchema);

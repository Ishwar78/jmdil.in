import { RequestHandler } from "express";
import { Service } from "../models/Service";

export const getAllServices: RequestHandler = async (_req, res) => {
  try {
    const services = await Service.find({ status: true }).sort({ created_at: -1 });
    res.json({ success: true, data: services });
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch services",
    });
  }
};

export const createService: RequestHandler = async (req, res) => {
  try {
    const { service_title, description, icon_url, header_image } = req.body;

    const service = new Service({
      service_title,
      description,
      icon_url,
      header_image,
    });

    await service.save();
    res.json({ success: true, data: service });
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create service",
    });
  }
};

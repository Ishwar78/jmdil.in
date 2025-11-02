import { RequestHandler } from "express";
import { Portfolio } from "../models/Portfolio";

export const getAllProjects: RequestHandler = async (_req, res) => {
  try {
    const projects = await Portfolio.find({ status: true }).sort({ created_at: -1 });
    res.json({ success: true, data: projects });
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

export const createProject: RequestHandler = async (req, res) => {
  try {
    const { project_title, category, image_url, short_description } = req.body;

    const project = new Portfolio({
      project_title,
      category,
      image_url,
      short_description,
    });

    await project.save();
    res.json({ success: true, data: project });
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create project",
    });
  }
};

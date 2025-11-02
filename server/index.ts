
import 'dotenv/config';
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { submitEnquiry, getAllEnquiries } from "./routes/enquiry";
import { getContactInfo } from "./routes/contact";
import { getAllServices, createService } from "./routes/services";
import { getAllProjects, createProject } from "./routes/portfolio";
import { adminLogin, refreshTokenHandler, verifyTokenHandler } from "./routes/admin-auth";
import { authenticateAdmin } from "./middleware/auth";
import {
  getAllProjectsAdmin,
  getProjectById,
  createProject as createProjectAdmin,
  updateProject,
  deleteProject,
  uploadProjectImage,
  upload,
} from "./routes/admin-portfolio";
import { connectDatabase } from "./config/database";

connectDatabase();

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  app.get("/api/demo", handleDemo);

  // Enquiry routes
  app.post("/api/enquiry", submitEnquiry);
  app.get("/api/enquiries", getAllEnquiries);

  // Contact info route
  app.get("/api/contact-info", getContactInfo);

  // Services routes
  app.get("/api/services", getAllServices);
  app.post("/api/services", createService);

  // Portfolio/Projects routes
  app.get("/api/projects", getAllProjects);
  app.post("/api/projects", createProject);

  // Admin authentication routes
  app.post("/api/admin/login", adminLogin);
  app.post("/api/admin/refresh", refreshTokenHandler);
  app.get("/api/admin/verify", verifyTokenHandler);

  // Admin portfolio routes (protected)
  app.get("/api/admin/portfolio", authenticateAdmin, getAllProjectsAdmin);
  app.get("/api/admin/portfolio/:id", authenticateAdmin, getProjectById);
  app.post("/api/admin/portfolio", authenticateAdmin, createProjectAdmin);
  app.put("/api/admin/portfolio/:id", authenticateAdmin, updateProject);
  app.delete("/api/admin/portfolio/:id", authenticateAdmin, deleteProject);
  app.post(
    "/api/admin/portfolio/:id/upload",
    authenticateAdmin,
    upload.single("image"),
    uploadProjectImage
  );

  // Admin enquiries route (protected)
  app.get("/api/admin/enquiries", authenticateAdmin, getAllEnquiries);

  return app;
}

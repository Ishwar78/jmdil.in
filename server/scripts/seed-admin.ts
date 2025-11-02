import mongoose from "mongoose";
import { AdminUser } from "../models/AdminUser";
import { Portfolio } from "../models/Portfolio";

const MONGODB_URI = process.env.MONGODB_URI || "";

const clientLogos = [
  { name: "Client 1", logo: "/clients/client-1.jpg" },
  { name: "Client 2", logo: "/clients/client-2.jpg" },
  { name: "Client 3", logo: "/clients/client-3.jpg" },
  { name: "Client 4", logo: "/clients/client-4.jpg" },
  { name: "Client 5", logo: "/clients/client-5.jpg" },
  { name: "Client 6", logo: "/clients/client-6.jpg" },
  { name: "Client 7", logo: "/clients/client-7.jpg" },
  { name: "Client 8", logo: "/clients/client-8.jpg" },
  { name: "Client 9", logo: "/clients/client-9.jpg" },
  { name: "Client 10", logo: "/clients/client-10.jpg" },
];

async function seedDatabase() {
  try {
    if (!MONGODB_URI) {
      console.error("❌ MONGODB_URI environment variable is not set");
      process.exit(1);
    }

    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    const existingAdmin = await AdminUser.findOne({ username: "admin" });
    if (!existingAdmin) {
      const admin = new AdminUser({
        username: "admin",
        password: "JMD@2025",
        email: "jmdinfinitylinks@gmail.com",
        role: "super_admin",
      });

      await admin.save();
      console.log("✅ Admin user created successfully");
      console.log("📧 Username: admin");
      console.log("🔑 Password: JMD@2025");
    } else {
      console.log("ℹ️  Admin user already exists");
    }

    const portfolioCount = await Portfolio.countDocuments();
    if (portfolioCount === 0) {
      const sampleProjects = [
        {
          project_title: "Solar Power Plant - 1MW",
          client_name: clientLogos[0].name,
          logo_url: clientLogos[0].logo,
          category: "Solar Energy",
          short_description: "Complete 1MW solar power installation for industrial use",
          full_description: "Designed and installed a comprehensive 1MW solar power plant with monitoring systems and grid connectivity.",
          location: "Rohtak, Haryana",
          completion_date: "2024-12",
          isFeatured: true,
          order: 1,
          status: true,
        },
        {
          project_title: "CCTV Security System",
          client_name: clientLogos[1].name,
          logo_url: clientLogos[1].logo,
          category: "Security",
          short_description: "Advanced CCTV surveillance system for corporate campus",
          full_description: "Deployed 50+ HD cameras with central monitoring station and 24/7 recording capabilities.",
          location: "Delhi NCR",
          completion_date: "2024-11",
          isFeatured: true,
          order: 2,
          status: true,
        },
        {
          project_title: "Street Light Installation",
          client_name: clientLogos[2].name,
          logo_url: clientLogos[2].logo,
          category: "Street Lighting",
          short_description: "LED street lighting for 5km stretch",
          full_description: "Installed energy-efficient LED street lights covering 5km with smart controls and maintenance support.",
          location: "Sonipat, Haryana",
          completion_date: "2024-10",
          isFeatured: false,
          order: 3,
          status: true,
        },
      ];

      await Portfolio.insertMany(sampleProjects);
      console.log("✅ Sample portfolio projects created");
    } else {
      console.log("ℹ️  Portfolio projects already exist");
    }

    console.log("\n🎉 Database seeding completed successfully!");
    console.log("\n📋 Admin Credentials:");
    console.log("   Username: admin");
    console.log("   Password: JMD@2025");
    console.log("\n🔗 Admin URL: http://localhost:5000/admin/login");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();

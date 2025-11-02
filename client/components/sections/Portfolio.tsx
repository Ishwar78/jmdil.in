import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Zap, Calendar, Building } from "lucide-react";
import { Link } from "react-router-dom";

interface Project {
  _id: string;
  project_title: string;
  client_name: string;
  logo_url: string;
  category: string;
  image_url: string;
  short_description: string;
  location: string;
  completion_date: string;
  isFeatured: boolean;
}

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch("/api/projects");
      if (response.ok) {
        const data = await response.json();
        setProjects(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    "All",
    "Construction",
    "Security",
    "Street Lighting",
    "Solar Energy",
    "Project Management",
    "Maintenance",
  ];

  const filteredProjects = selectedCategory === "All"
    ? projects.slice(0, 6)
    : projects.filter((p) => p.category === selectedCategory).slice(0, 6);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#33BDFF] font-semibold text-lg mb-4">
            Our Projects
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
            Successful Project
            <span className="block text-[#33BDFF]">
              Implementations
            </span>
          </h2>
          <p className="text-lg text-[#757F95] max-w-3xl mx-auto leading-relaxed">
            Explore our diverse portfolio of completed projects across
            construction, security (CCTV), street lighting, and solar sectors, demonstrating our expertise in delivering reliable
            solutions.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-[#33BDFF] text-white shadow-lg"
                  : "bg-gray-100 text-[#757F95] hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="text-center py-12 text-[#757F95]">
            Loading projects...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12 text-[#757F95]">
            No projects found in this category.
          </div>
        ) : (
          <>
            {/* Project Grid - Showing filtered projects */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredProjects.map((project) => (
                <div
                  key={project._id}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden">
                    {project.image_url ? (
                      <img
                        src={project.image_url}
                        alt={project.project_title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#105399] to-[#33BDFF]" />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#33BDFF] text-white px-3 py-1 rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                    {project.logo_url && (
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-md">
                        <img
                          src={project.logo_url}
                          alt={project.client_name}
                          className="h-10 w-10 object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#183351] mb-3 group-hover:text-[#33BDFF] transition-colors duration-300">
                      {project.project_title}
                    </h3>

                    {project.client_name && (
                      <p className="text-sm text-[#757F95] mb-3 font-medium">
                        {project.client_name}
                      </p>
                    )}

                    <div className="space-y-2 mb-6">
                      {project.location && (
                        <div className="flex items-center space-x-2 text-[#757F95] text-sm">
                          <MapPin size={16} className="text-[#33BDFF]" />
                          <span>{project.location}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-2 text-[#757F95] text-sm">
                        <Building size={16} className="text-[#33BDFF]" />
                        <span>{project.category}</span>
                      </div>
                      {project.completion_date && (
                        <div className="flex items-center space-x-2 text-[#757F95] text-sm">
                          <Calendar size={16} className="text-[#33BDFF]" />
                          <span>Completed: {project.completion_date}</span>
                        </div>
                      )}
                    </div>

                    {project.short_description && (
                      <p className="text-sm text-[#757F95] mb-4 line-clamp-2">
                        {project.short_description}
                      </p>
                    )}

                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-[#33BDFF] group-hover:text-white group-hover:border-[#33BDFF] transition-all duration-300"
                    >
                      View Details
                      <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Project Statistics</h3>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Our track record speaks for itself with successful installations
              across multiple states.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">500+</div>
              <div className="text-sm text-blue-100">kWp Installed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">20+MWp</div>
              <div className="text-sm text-blue-100">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">5+</div>
              <div className="text-sm text-blue-100">States Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">100%</div>
              <div className="text-sm text-blue-100">Success Rate</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold text-[#183351] mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-lg text-[#757F95] mb-8 max-w-2xl mx-auto">
            Join our growing list of satisfied clients with our comprehensive construction, security, street lighting, and solar solutions.
          </p>
        <Button
  asChild
  className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full"
>
  <Link to="/get-quote" aria-label="Get Your Free Quote">
    Get Your Free Quote
    <ArrowRight size={20} className="ml-2" />
  </Link>
</Button>

        </div>
      </div>
    </section>
  );
}

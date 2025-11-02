import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Upload,
  Image as ImageIcon,
  Save,
  X,
  Home,
} from "lucide-react";

interface Project {
  _id: string;
  project_title: string;
  client_name: string;
  logo_url: string;
  category: string;
  image_url: string;
  short_description: string;
  full_description: string;
  location: string;
  completion_date: string;
  isFeatured: boolean;
  order: number;
  status: boolean;
}

export default function PortfolioManager() {
  const { user, logout, isAuthenticated, token } = useAdminAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(
    null
  );

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/admin/login");
      return;
    }
    fetchProjects();
  }, [isAuthenticated, navigate]);

  const fetchProjects = async () => {
    try {
      const response = await fetch("/api/admin/portfolio", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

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

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const handleCreateNew = () => {
    setEditingProject({
      project_title: "",
      client_name: "",
      logo_url: "",
      category: "",
      image_url: "",
      short_description: "",
      full_description: "",
      location: "",
      completion_date: "",
      isFeatured: false,
      order: 0,
      status: true,
    });
    setIsEditing(true);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!editingProject) return;

    try {
      const url = editingProject._id
        ? `/api/admin/portfolio/${editingProject._id}`
        : "/api/admin/portfolio";

      const method = editingProject._id ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editingProject),
      });

      if (response.ok) {
        setIsEditing(false);
        setEditingProject(null);
        fetchProjects();
      }
    } catch (error) {
      console.error("Error saving project:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const response = await fetch(`/api/admin/portfolio/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchProjects();
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "logo" | "image"
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject?._id) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("type", type);

    try {
      const response = await fetch(
        `/api/admin/portfolio/${editingProject._id}/upload`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (response.ok) {
        const data = await response.json();
        setEditingProject({
          ...editingProject,
          [type === "logo" ? "logo_url" : "image_url"]: data.data.imageUrl,
        });
        fetchProjects();
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F6F6F6]">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/jmd-logo.png" alt="JMD Logo" className="h-12" />
            <div>
              <h1 className="text-2xl font-bold text-[#183351]">
                Portfolio Manager
              </h1>
              <p className="text-sm text-[#757F95]">
                Manage projects and client logos
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/dashboard">
              <Button variant="outline" className="flex items-center gap-2">
                <Home size={16} />
                Dashboard
              </Button>
            </Link>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center gap-2"
            >
              <LogOut size={16} />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#183351]">
            All Projects ({projects.length})
          </h2>
          <Button
            onClick={handleCreateNew}
            className="bg-[#33BDFF] hover:bg-[#105399] flex items-center gap-2"
          >
            <Plus size={20} />
            Add New Project
          </Button>
        </div>

        {isEditing && editingProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[#183351]">
                  {editingProject._id ? "Edit Project" : "New Project"}
                </h3>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditingProject(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-[#183351] mb-2">
                    Project Title *
                  </label>
                  <Input
                    value={editingProject.project_title || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        project_title: e.target.value,
                      })
                    }
                    placeholder="Enter project title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#183351] mb-2">
                    Client Name
                  </label>
                  <Input
                    value={editingProject.client_name || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        client_name: e.target.value,
                      })
                    }
                    placeholder="Enter client name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#183351] mb-2">
                    Category *
                  </label>
                  <select
                    value={editingProject.category || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value,
                      })
                    }
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select category</option>
                    <option value="Construction">Construction</option>
                    <option value="Solar Energy">Solar Energy</option>
                    <option value="Street Lighting">Street Lighting</option>
                    <option value="Project Management">
                      Project Management
                    </option>
                    <option value="Security">CCTV Security</option>
                    <option value="Maintenance">Maintenance & Support</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#183351] mb-2">
                    Location
                  </label>
                  <Input
                    value={editingProject.location || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        location: e.target.value,
                      })
                    }
                    placeholder="Project location"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#183351] mb-2">
                    Completion Date
                  </label>
                  <Input
                    value={editingProject.completion_date || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        completion_date: e.target.value,
                      })
                    }
                    placeholder="e.g., 2024-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#183351] mb-2">
                    Order
                  </label>
                  <Input
                    type="number"
                    value={editingProject.order || 0}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        order: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-[#183351] mb-2">
                  Short Description
                </label>
                <Textarea
                  value={editingProject.short_description || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      short_description: e.target.value,
                    })
                  }
                  placeholder="Brief description"
                  rows={2}
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-[#183351] mb-2">
                  Full Description
                </label>
                <Textarea
                  value={editingProject.full_description || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      full_description: e.target.value,
                    })
                  }
                  placeholder="Detailed description"
                  rows={4}
                />
              </div>

              {editingProject._id && (
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-[#183351] mb-2">
                      Client Logo
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      {editingProject.logo_url && (
                        <img
                          src={editingProject.logo_url}
                          alt="Logo"
                          className="w-32 h-32 object-contain mx-auto mb-2"
                        />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, "logo")}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label htmlFor="logo-upload">
                        <Button
                          type="button"
                          variant="outline"
                          className="cursor-pointer"
                          onClick={() =>
                            document.getElementById("logo-upload")?.click()
                          }
                        >
                          <Upload size={16} className="mr-2" />
                          Upload Logo
                        </Button>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#183351] mb-2">
                      Project Image
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      {editingProject.image_url && (
                        <img
                          src={editingProject.image_url}
                          alt="Project"
                          className="w-full h-32 object-cover mx-auto mb-2 rounded"
                        />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, "image")}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload">
                        <Button
                          type="button"
                          variant="outline"
                          className="cursor-pointer"
                          onClick={() =>
                            document.getElementById("image-upload")?.click()
                          }
                        >
                          <Upload size={16} className="mr-2" />
                          Upload Image
                        </Button>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 mb-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingProject.isFeatured || false}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        isFeatured: e.target.checked,
                      })
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#183351]">Featured Project</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingProject.status !== false}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        status: e.target.checked,
                      })
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#183351]">Active</span>
                </label>
              </div>

              {!editingProject._id && (
                <p className="text-sm text-[#757F95] mb-4 bg-blue-50 p-3 rounded">
                  Note: Save the project first to upload logo and images.
                </p>
              )}

              <div className="flex gap-3">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-[#33BDFF] hover:bg-[#105399]"
                >
                  <Save size={16} className="mr-2" />
                  Save Project
                </Button>
                <Button
                  onClick={() => {
                    setIsEditing(false);
                    setEditingProject(null);
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {isLoading ? (
          <p className="text-center py-8 text-[#757F95]">Loading...</p>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl">
            <ImageIcon size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-[#757F95]">No projects yet. Add your first project!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project._id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-gray-200 relative">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.project_title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <ImageIcon size={48} className="text-gray-400" />
                    </div>
                  )}
                  {project.logo_url && (
                    <div className="absolute top-3 left-3 bg-white p-2 rounded-lg shadow-md">
                      <img
                        src={project.logo_url}
                        alt={project.client_name}
                        className="h-12 w-12 object-contain"
                      />
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-[#183351]">
                        {project.project_title}
                      </h3>
                      <p className="text-sm text-[#757F95]">
                        {project.client_name}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(project)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(project._id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-[#757F95] mb-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {project.category}
                    </span>
                    {project.isFeatured && (
                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded ml-2">
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#757F95] line-clamp-2">
                    {project.short_description}
                  </p>

                  {project.location && (
                    <p className="text-xs text-[#757F95] mt-2">
                      📍 {project.location}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { Button } from "@/components/ui/button";
import {
  LogOut,
  FolderKanban,
  Mail,
  Eye,
  Calendar,
  User,
} from "lucide-react";

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  page_source: string;
  timestamp: string;
}

export default function AdminDashboard() {
  const { user, logout, isAuthenticated, token } = useAdminAuth();
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/admin/login");
      return;
    }

    fetchEnquiries();
  }, [isAuthenticated, navigate]);

  const fetchEnquiries = async () => {
    try {
      const response = await fetch("/api/admin/enquiries", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setEnquiries(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching enquiries:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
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
                Admin Dashboard
              </h1>
              <p className="text-sm text-[#757F95]">
                Welcome back, {user?.username}
              </p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="flex items-center gap-2"
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/admin/portfolio"
            className="bg-gradient-to-br from-[#105399] to-[#33BDFF] text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white/20 p-4 rounded-xl">
                <FolderKanban size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Portfolio Manager</h2>
                <p className="text-blue-100">Manage projects and clients</p>
              </div>
            </div>
          </Link>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-[#33BDFF]/10 p-4 rounded-xl">
                <Mail size={32} className="text-[#33BDFF]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#183351]">
                  Enquiries
                </h2>
                <p className="text-[#757F95]">{enquiries.length} total</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-[#183351] mb-6">
            Recent Enquiries
          </h2>

          {isLoading ? (
            <p className="text-center py-8 text-[#757F95]">Loading...</p>
          ) : enquiries.length === 0 ? (
            <p className="text-center py-8 text-[#757F95]">No enquiries yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-[#183351]">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-[#183351]">
                      Contact
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-[#183351]">
                      Subject
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-[#183351]">
                      Source
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-[#183351]">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.slice(0, 10).map((enquiry) => (
                    <tr
                      key={enquiry._id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <User size={16} className="text-[#757F95]" />
                          <span className="font-medium text-[#183351]">
                            {enquiry.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#757F95]">
                        <div>{enquiry.email}</div>
                        <div>{enquiry.phone}</div>
                      </td>
                      <td className="py-3 px-4 text-[#183351]">
                        {enquiry.subject || "General Enquiry"}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#757F95]">
                        {enquiry.page_source}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#757F95]">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          {new Date(enquiry.timestamp).toLocaleDateString()}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

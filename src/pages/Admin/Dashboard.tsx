import { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package as PkgIcon, 
  MessageSquare, 
  LogOut, 
  Plus, 
  TrendingUp, 
  Users, 
  Calendar,
  Globe,
  Trash2,
  Edit,
  ArrowUpRight
} from "lucide-react";
import ManagePackages from "./ManagePackages";
import ManageMessages from "./ManageMessages";
import { motion } from "motion/react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [stats, setStats] = useState({ packages: 0, messages: 0 });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
      return;
    }

    // Fetch initial stats
    const fetchStats = async () => {
      try {
        const [pkgs, msgs] = await Promise.all([
          fetch("/api/packages").then(r => r.json()),
          fetch("/api/messages", { 
            headers: { Authorization: `Bearer ${token}` } 
          }).then(r => r.json())
        ]);
        setStats({ packages: pkgs.length, messages: msgs.length });
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
    };

    fetchStats();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const navItems = [
    { name: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Manage Packages", path: "/admin/dashboard/packages", icon: PkgIcon },
    { name: "User Messages", path: "/admin/dashboard/messages", icon: MessageSquare },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 pt-20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 fixed left-0 top-20 bottom-0 z-10 hidden md:block">
        <div className="p-6">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    isActive 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <item.icon size={18} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all border border-transparent hover:border-red-100"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow md:ml-64 p-8">
        <Routes>
          <Route index element={
            <div className="space-y-12">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard Overview</h1>
                  <p className="text-slate-500">Welcome back. Here's what's happening with Travelora today.</p>
                </div>
                <Link 
                  to="/admin/dashboard/packages?add=true"
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all"
                >
                  <Plus size={20} />
                  <span>Add New Package</span>
                </Link>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                  title="Active Packages" 
                  value={stats.packages} 
                  icon={PkgIcon} 
                  color="blue" 
                  trend="+2 this month"
                />
                <StatCard 
                  title="New Messages" 
                  value={stats.messages} 
                  icon={MessageSquare} 
                  color="amber" 
                  trend="Requires action"
                />
                <StatCard 
                  title="Total Visitors" 
                  value="12.5k" 
                  icon={Users} 
                  color="green" 
                  trend="+18% vs last week"
                />
                <StatCard 
                  title="Booking Leads" 
                  value="482" 
                  icon={Calendar} 
                  color="purple" 
                  trend="+5% conversion"
                />
              </div>

              {/* Recent Activity / Quick Links */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
                <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm">
                   <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold text-slate-900">Recent Messages</h3>
                      <Link to="/admin/dashboard/messages" className="text-blue-600 hover:scale-105 transition-transform"><ArrowUpRight size={20} /></Link>
                   </div>
                   <div className="space-y-6">
                      <p className="text-slate-400 text-sm text-center py-10">All signals are clear. <br/> No urgent messages pending.</p>
                   </div>
                </div>
                <div className="bg-slate-900 rounded-[2rem] p-8 text-white">
                   <h3 className="text-xl font-bold mb-6">System Status</h3>
                   <div className="space-y-6">
                      <StatusItem label="Database" status="Operational" />
                      <StatusItem label="Image Server" status="Operational" />
                      <StatusItem label="Email API" status="Operational" />
                      <StatusItem label="Security" status="Shield Active" />
                   </div>
                </div>
              </div>
            </div>
          } />
          <Route path="packages" element={<ManagePackages />} />
          <Route path="messages" element={<ManageMessages />} />
        </Routes>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, trend }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    green: "bg-green-50 text-green-600 border-green-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100"
  };

  return (
    <div className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all`}>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${colors[color]}`}>
        <Icon size={24} />
      </div>
      <div className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-1">{title}</div>
      <div className="text-3xl font-black text-slate-900 mb-2">{value}</div>
      <div className="text-xs text-slate-500 font-medium">{trend}</div>
    </div>
  );
}

function StatusItem({ label, status }: any) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
      <span className="text-slate-400 font-medium text-sm">{label}</span>
      <div className="flex items-center">
        <span className="w-2 h-2 bg-green-500 rounded-full mr-2 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
        <span className="text-sm font-bold">{status}</span>
      </div>
    </div>
  );
}

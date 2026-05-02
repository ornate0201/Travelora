import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, X, Upload, MapPin, DollarSign, Tag, Loader2 } from "lucide-react";
import { Package } from "../../types";
import { motion, AnimatePresence } from "motion/react";

export default function ManagePackages() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<Package | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    category: "Asia",
    price: "",
    short_description: "",
    full_description: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  const fetchPackages = async () => {
    const res = await fetch("/api/packages");
    const data = await res.json();
    setPackages(data);
  };

  useEffect(() => {
    fetchPackages();
    // Check if redirecting from dashboard "Add" button
    if (new URLSearchParams(window.location.search).get("add") === "true") {
      setIsModalOpen(true);
    }
  }, []);

  const handleOpenModal = (pkg: Package | null = null) => {
    if (pkg) {
      setEditingPkg(pkg);
      setFormData({
        title: pkg.title,
        location: pkg.location,
        category: pkg.category,
        price: pkg.price.toString(),
        short_description: pkg.short_description,
        full_description: pkg.full_description,
      });
    } else {
      setEditingPkg(null);
      setFormData({
        title: "",
        location: "",
        category: "Asia",
        price: "",
        short_description: "",
        full_description: "",
      });
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem("adminToken");
    const form = new FormData();
    Object.entries(formData).forEach(([key, val]) => form.append(key, val as string));
    if (imageFile) form.append("image", imageFile);

    const url = editingPkg ? `/api/packages/${editingPkg.id}` : "/api/packages";
    const method = editingPkg ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });

      if (res.ok) {
        fetchPackages();
        setIsModalOpen(false);
      }
    } catch (err) {
      console.error("Save error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this package?")) return;

    const token = localStorage.getItem("adminToken");
    try {
      await fetch(`/api/packages/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPackages();
    } catch (err) {
      console.error("Delete error", err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Package Inventory</h2>
        <button
          onClick={() => handleOpenModal()}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all"
        >
          <Plus size={20} />
          <span>New Entry</span>
        </button>
      </div>

      <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Image</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Title & Location</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Category</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Price</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {packages.map((pkg) => (
              <tr key={pkg.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5">
                  <img
                    src={pkg.image || "https://picsum.photos/seed/thumb/100/100"}
                    alt={pkg.title}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                </td>
                <td className="px-8 py-5">
                  <div className="font-bold text-slate-900">{pkg.title}</div>
                  <div className="text-sm text-slate-400 flex items-center mt-1">
                    <MapPin size={12} className="mr-1" /> {pkg.location}
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    pkg.category === "Asia" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                  }`}>
                    {pkg.category}
                  </span>
                </td>
                <td className="px-8 py-5 font-bold text-blue-600">${pkg.price}</td>
                <td className="px-8 py-5">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleOpenModal(pkg)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(pkg.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {packages.length === 0 && (
          <div className="text-center py-20 text-slate-400 font-medium italic">No travel packages registered yet.</div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl relative z-70 overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-slate-900">
                  {editingPkg ? "Refine Package" : "New Travel Experience"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-full">
                  <X />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Journey Title</label>
                    <input
                      required
                      className="w-full bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Destination</label>
                    <input
                      required
                      className="w-full bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Collection</label>
                    <select
                      className="w-full bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="Asia">Asia Destinations</option>
                      <option value="Bangladesh">Bangladesh Tourist Spots</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Price (USD)</label>
                    <input
                      required
                      type="number"
                      className="w-full bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Short Preview Description</label>
                  <textarea
                    required
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium resize-none"
                    value={formData.short_description}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Comprehensive Itinerary & Info</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium resize-none"
                    value={formData.full_description}
                    onChange={(e) => setFormData({ ...formData, full_description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Package Visual (Image)</label>
                  <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-6 hover:border-blue-400 transition-colors group">
                    <input
                      type="file"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                    />
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <div className="bg-slate-100 p-3 rounded-xl group-hover:bg-blue-50 transition-colors">
                        <Upload size={24} className="text-slate-400 group-hover:text-blue-600" />
                      </div>
                      <span className="text-sm font-semibold text-slate-500 group-hover:text-blue-600 transition-colors">
                        {imageFile ? imageFile.name : "Select or drag new image"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-grow bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 disabled:opacity-50 flex items-center justify-center"
                  >
                    {loading ? <Loader2 className="animate-spin mr-2" /> : null}
                    {editingPkg ? "Update Package" : "Publish Experience"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

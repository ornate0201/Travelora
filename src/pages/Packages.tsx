import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { MapPin, ArrowRight, Filter } from "lucide-react";
import { Package } from "../types";

export default function Packages() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);

  const categoryFilter = searchParams.get("category") || "All";

  useEffect(() => {
    setLoading(true);
    fetch("/api/packages")
      .then((res) => res.json())
      .then((data) => {
        setPackages(data);
        setLoading(false);
      });
  }, []);

  const filteredPackages = categoryFilter === "All" 
    ? packages 
    : packages.filter(p => p.category === categoryFilter);

  const handleCategoryChange = (cat: string) => {
    if (cat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Travel Packages</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg mb-12">
            Choose from our carefully curated list of travel experiences across Asia and the beautiful landscapes of Bangladesh.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {["All", "Asia", "Bangladesh"].map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                  categoryFilter === cat 
                    ? "bg-blue-600 text-white shadow-xl shadow-blue-600/30" 
                    : "bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600"
                }`}
              >
                {cat} Destinations
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-white min-h-[400px]">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-slate-50 h-96 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group flex flex-col"
                >
                  <div className="relative h-60 overflow-hidden shrink-0">
                    <img
                      src={pkg.image || "https://picsum.photos/seed/travel/800/600"}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-blue-600 shadow-sm">
                      {pkg.category}
                    </div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-center text-slate-400 text-xs mb-3">
                      <MapPin size={14} className="mr-1" />
                      <span>{pkg.location}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{pkg.title}</h3>
                    <p className="text-slate-500 text-sm mb-8 line-clamp-3">
                      {pkg.short_description}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-100">
                      <div>
                        <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider">Per Person</span>
                        <span className="text-2xl font-bold text-blue-600">${pkg.price}</span>
                      </div>
                      <Link
                        to={`/packages/${pkg.id}`}
                        className="flex items-center space-x-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors group/link"
                      >
                        <span>See More</span>
                        <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter size={32} className="text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No Packages Found</h3>
              <p className="text-slate-500">Try changing your filters or check back later.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

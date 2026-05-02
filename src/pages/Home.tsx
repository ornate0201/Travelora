import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Compass, ShieldCheck, Headphones, ArrowRight, Star, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { Package } from "../types";

export default function Home() {
  const [packages, setPackages] = useState<Package[]>([]);

  useEffect(() => {
    fetch("/api/packages")
      .then((res) => res.json())
      .then((data) => setPackages(data.slice(0, 3))); // Show top 3
  }, []);

  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      title: "Trusted Agency",
      desc: "Top rated travel agency with over 10 years of experience in creating memories.",
    },
    {
      icon: <Star className="w-8 h-8 text-blue-600" />,
      title: "Best Price Guarantee",
      desc: "We ensure you get the most premium experience at the most competitive price.",
    },
    {
      icon: <Headphones className="w-8 h-8 text-blue-600" />,
      title: "24/7 Support",
      desc: "Our travel experts are available around the clock to assist your journey.",
    },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1920"
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h4 className="text-amber-500 font-bold tracking-widest uppercase mb-4 text-sm">
              Discover the world with us
            </h4>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Your Journey <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-400">Begins Here.</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 max-w-lg leading-relaxed">
              Experience hand-picked travel packages designed to give you the most unforgettable moments across the globe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/packages"
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/30"
              >
                <span>Explore Packages</span>
                <Compass className="w-5 h-5" />
              </Link>
              <Link
                to="/about"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all text-center"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Escapes</h2>
              <p className="text-slate-500 max-w-md">Our most popular and highly-rated travel packages curated just for you.</p>
            </div>
            <Link to="/packages" className="hidden md:flex items-center text-blue-600 font-bold hover:text-blue-700 group">
              <span>View All Packages</span>
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.length > 0 ? (
              packages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={pkg.image || "https://picsum.photos/seed/travel/800/600"}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600">
                      {pkg.category}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center text-slate-400 text-xs mb-3">
                      <MapPin size={14} className="mr-1" />
                      <span>{pkg.location}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{pkg.title}</h3>
                    <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                      {pkg.short_description}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                      <div>
                        <span className="text-xs text-slate-400 block uppercase font-semibold">Starts From</span>
                        <span className="text-2xl font-bold text-blue-600">${pkg.price}</span>
                      </div>
                      <Link
                        to={`/packages/${pkg.id}`}
                        className="bg-slate-900 text-white p-3 rounded-2xl hover:bg-blue-600 transition-colors shadow-lg"
                      >
                        <ArrowRight size={20} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              // Empty state / placeholders
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-slate-100 h-[450px] rounded-3xl animate-pulse" />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8df9?auto=format&fit=crop&q=80&w=800"
                alt="Travel Experience"
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-amber-500 rounded-3xl -z-0 hidden md:block" />
              <div className="absolute top-1/2 -left-12 -translate-y-1/2 bg-white px-8 py-6 rounded-2xl shadow-xl z-20 hidden md:block transform -rotate-6">
                <div className="text-3xl font-bold text-blue-600">10k+</div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">Happy Travelers</div>
              </div>
            </div>

            <div>
              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Why Travelora</h4>
              <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">
                Crafting Authentic Travel <br /> Experiences Since 2015
              </h2>
              <div className="space-y-10">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-6">
                    <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                      <p className="text-slate-500 leading-relaxed text-sm">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

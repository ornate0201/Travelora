import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { MapPin, Calendar, Users, CheckCircle2, XCircle, ArrowLeft, Phone, Share2 } from "lucide-react";
import { Package } from "../types";

export default function PackageDetails() {
  const { id } = useParams();
  const [pkg, setPkg] = useState<Package | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/packages/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPkg(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="pt-40 text-center min-h-screen">Loading adventure...</div>;
  }

  if (!pkg) {
    return (
      <div className="pt-40 text-center min-h-screen">
        <h2 className="text-3xl font-bold mb-4">Package Not Found</h2>
        <Link to="/packages" className="text-blue-600 hover:underline">Return to Packages</Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Banner */}
      <section className="relative h-[60vh] min-h-[400px]">
        <img 
          src={pkg.image || "https://picsum.photos/seed/view/1920/1080"} 
          alt={pkg.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 py-12">
          <div className="container mx-auto px-6">
            <Link 
              to="/packages" 
              className="inline-flex items-center text-white/80 hover:text-white mb-6 text-sm font-medium transition-colors"
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to all packages
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center text-amber-500 text-sm font-bold uppercase tracking-widest mb-4">
                  <MapPin size={16} className="mr-2" />
                  <span>{pkg.location}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">{pkg.title}</h1>
                <div className="flex items-center space-x-6 text-white/70 text-sm">
                  <div className="flex items-center"><Calendar size={18} className="mr-2" /> 5 Days / 4 Nights</div>
                  <div className="flex items-center"><Users size={18} className="mr-2" /> Min. 2 Persons</div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-2xl shrink-0 hidden md:block">
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1 text-center">Price per person</div>
                <div className="text-4xl font-black text-blue-600 text-center">${pkg.price}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-6 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <span className="w-8 h-1 bg-blue-600 mr-4 rounded-full"></span>
                Description & Overview
              </h2>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
                <p className="font-semibold text-slate-900 text-lg">{pkg.short_description}</p>
                <div className="whitespace-pre-wrap">{pkg.full_description}</div>
              </div>
            </div>

            {/* Features/Inclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                  <CheckCircle2 size={24} className="text-green-500 mr-3" />
                  What's Included
                </h3>
                <ul className="space-y-4 text-slate-600">
                  <li className="flex items-center">Premium Accommodation</li>
                  <li className="flex items-center">Private Airport Transfers</li>
                  <li className="flex items-center">Daily Breakfast & Dinner</li>
                  <li className="flex items-center">Professional Tour Guide</li>
                  <li className="flex items-center">Entrance Fees & Taxes</li>
                </ul>
              </div>
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                  <XCircle size={24} className="text-red-500 mr-3" />
                  What's Excluded
                </h3>
                <ul className="space-y-4 text-slate-600">
                  <li className="flex items-center">International Flights</li>
                  <li className="flex items-center">Personal Expenses</li>
                  <li className="flex items-center">Lunch & High Tea</li>
                  <li className="flex items-center">Travel Insurance</li>
                  <li className="flex items-center">Optional Activities</li>
                </ul>
              </div>
            </div>

            {/* FAQ Item placeholder */}
            <div className="bg-blue-600 rounded-[2rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-600/30">
              <div className="max-w-md">
                <h3 className="text-3xl font-bold mb-4">Have questions about this package?</h3>
                <p className="text-blue-100 italic">Our travel experts are ready to curate the perfect itinerary for you based on this package.</p>
              </div>
              <div className="flex gap-4">
                <Link to="/contact" className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-colors">
                  Contact Now
                </Link>
                <div className="bg-blue-700 p-4 rounded-2xl">
                  <Share2 size={24} />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              {/* Booking Card */}
              <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 p-8">
                <div className="md:hidden flex justify-between items-center mb-8 pb-6 border-b border-slate-100">
                   <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Price starts from</span>
                   <span className="text-3xl font-black text-blue-600">${pkg.price}</span>
                </div>
                
                <h4 className="text-xl font-bold text-slate-900 mb-6 text-center">Book This Experience</h4>
                <div className="space-y-4">
                   <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Preferred Date</label>
                      <input type="date" className="w-full bg-transparent text-slate-900 font-semibold focus:outline-none" />
                   </div>
                   <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Travelers</label>
                      <select className="w-full bg-transparent text-slate-900 font-semibold focus:outline-none">
                         <option>2 Persons</option>
                         <option>3-5 Persons</option>
                         <option>Large Group (5+)</option>
                      </select>
                   </div>
                   <button className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]">
                      Proceed to Inquiry
                   </button>
                </div>
                <div className="mt-8 flex items-center justify-center space-x-4 text-slate-400">
                   <div className="flex -space-x-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                           <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                        </div>
                      ))}
                   </div>
                   <span className="text-xs font-medium">Joined by 12+ others this month</span>
                </div>
              </div>

              {/* Support Card */}
              <div className="bg-slate-900 rounded-3xl p-8 text-white">
                <div className="flex items-center space-x-4 mb-6">
                   <div className="bg-blue-600 p-3 rounded-xl">
                      <Phone size={20} />
                   </div>
                   <div>
                      <h5 className="font-bold">Need Help?</h5>
                      <p className="text-xs text-slate-400">Response within 2 hours</p>
                   </div>
                </div>
                <div className="text-xl font-bold mb-2">+880 1234 567890</div>
                <p className="text-slate-400 text-sm">Call us now to get a customized version of this package.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

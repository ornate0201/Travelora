import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="pt-24 pb-20">
      <section className="bg-slate-900 py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
           <img 
            src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&q=80&w=1920" 
            alt="Contact Header"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Connect With Us</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Ready to start your journey? Our travel consultants are just a message away.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h3>
                <div className="space-y-10">
                  <div className="flex items-start space-x-6">
                    <div className="bg-blue-100 p-4 rounded-2xl shrink-0">
                      <Phone className="text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Phone Number</h4>
                      <p className="text-slate-500">+880 1234 567890</p>
                      <p className="text-slate-500 text-sm mt-1">Mon-Fri: 9am to 6pm</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="bg-amber-100 p-4 rounded-2xl shrink-0">
                      <Mail className="text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Email Address</h4>
                      <p className="text-slate-500">hello@travelora.com</p>
                      <p className="text-slate-500 text-sm mt-1">Support: help@travelora.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="bg-green-100 p-4 rounded-2xl shrink-0">
                      <MapPin className="text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Our Office</h4>
                      <p className="text-slate-500">
                        123 Travel Avenue, Suite 456<br />
                        Gulshan-2, Dhaka 1212<br />
                        Bangladesh
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-emerald-600 p-8 rounded-[2rem] text-white overflow-hidden relative group cursor-pointer shadow-lg shadow-emerald-600/20">
                <div className="relative z-10">
                  <h4 className="text-xl font-bold mb-2">WhatsApp Us</h4>
                  <p className="text-emerald-100 text-sm mb-6">Instant support for urgent flight & booking queries.</p>
                  <button className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold text-sm">
                    Start Chat
                  </button>
                </div>
                <div className="absolute -right-8 -bottom-8 opacity-20 group-hover:scale-110 transition-transform duration-500">
                   <Phone size={140} />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 rounded-[3rem] p-8 md:p-16 border border-slate-100 shadow-xl shadow-slate-200/50">
                <h3 className="text-3xl font-bold text-slate-900 mb-12">Send a Message</h3>
                
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="text-center py-20"
                    >
                      <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle size={48} className="text-green-600" />
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900 mb-4">Message Sent Successfully!</h4>
                      <p className="text-slate-500">Thank you for reaching out. A travel specialist will contact you shortly.</p>
                      <button 
                        onClick={() => setStatus("idle")}
                        className="mt-8 text-blue-600 font-bold hover:underline"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-8"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                           <input
                            required
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-white border border-slate-200 px-6 py-4 rounded-2xl focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                           <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                           <input
                            required
                            type="email"
                            placeholder="john@example.com"
                            className="w-full bg-white border border-slate-200 px-6 py-4 rounded-2xl focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Your Message</label>
                        <textarea
                          required
                          rows={6}
                          placeholder="Tell us about your travel plans..."
                          className="w-full bg-white border border-slate-200 px-6 py-4 rounded-2xl focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all resize-none"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="w-full md:w-auto bg-blue-600 text-white px-12 py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed group"
                      >
                        <span>{status === "submitting" ? "Sending..." : "Submit Inquiry"}</span>
                        <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </button>
                      {status === "error" && (
                        <p className="text-red-500 text-sm font-medium">Something went wrong. Please try again later.</p>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

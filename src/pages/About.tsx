import { motion } from "motion/react";
import { Target, Eye, Award, Globe } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Founded", value: "2015" },
    { label: "Destinations", value: "500+" },
    { label: "Guides", value: "150+" },
    { label: "Safe Travels", value: "25k+" },
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <section className="bg-slate-900 py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=1920" 
            alt="About Header"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Redefining Your <br /> Travel Experience
          </motion.h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Travelora is more than a booking agency. We are your dedicated travel partners 
             committed to finding the soul of every destination.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900">Who We Are</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                Travelora was born from a passion for exploration and a frustration with generic, 
                over-commercialized tours. Our team of seasoned travelers spent years scouting 
                undiscovered corners of the world to bring you authentic experiences.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We believe that travel has the power to transform lives, broaden perspectives, and 
                build bridges between cultures. That's why every package we offer is carefully 
                vetted for quality, sustainability, and cultural integrity.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                {stats.map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-4xl font-bold text-blue-600">{stat.value}</div>
                    <div className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center text-center">
              <div className="bg-blue-100 p-6 rounded-full mb-8">
                <Target size={40} className="text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-500">
                To simplify the complexity of global travel while amplifying its magic. 
                We aim to make premium travel accessible through transparent pricing and expert curation.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center text-center">
              <div className="bg-amber-100 p-6 rounded-full mb-8">
                <Eye size={40} className="text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-500">
                To become the world's most trusted name in personalized travel, known for 
                unwavering quality and a deep respect for the communities we visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                alt="Rozario Nix"
                className="w-full h-full object-cover min-h-[400px]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
              <Award className="text-amber-500 w-12 h-12 mb-8" />
              <h4 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Founder & CEO</h4>
              <h2 className="text-4xl font-bold text-white mb-6">Rozario Nix</h2>
              <p className="text-slate-300 italic mb-8 border-l-4 border-blue-600 pl-6 text-lg">
                "Travel is the only thing you buy that makes you richer. At Travelora, we don't just sell tickets; we create stories that stay with you forever."
              </p>
              <p className="text-slate-400 leading-relaxed uppercase tracking-tighter text-sm font-semibold">
                With over 20 years of experience in the global travel industry, Rozario founded 
                Travelora with a singular focus on quality and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

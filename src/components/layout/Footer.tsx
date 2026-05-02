import { Link } from "react-router-dom";
import { Plane, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Plane className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Travel<span className="text-amber-500">ora</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Explore the world's most beautiful destinations with Travelora. 
              We provide premium, personalized travel experiences for the modern explorer.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/packages" className="hover:text-white transition-colors">Travel Packages</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-white font-bold mb-6">Popular Areas</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/packages?category=Asia" className="hover:text-white transition-colors">Bali, Indonesia</Link></li>
              <li><Link to="/packages?category=Asia" className="hover:text-white transition-colors">Kuala Lumpur, Malaysia</Link></li>
              <li><Link to="/packages?category=Bangladesh" className="hover:text-white transition-colors">Cox's Bazar, BD</Link></li>
              <li><Link to="/packages?category=Bangladesh" className="hover:text-white transition-colors">Sylhet, BD</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Get In Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-blue-500 mt-1" />
                <span>123 Travel Avenue, Suite 456<br />Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-500" />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-500" />
                <span>hello@travelora.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} Travelora Agency. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <Link to="/admin/login" className="hover:text-white transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

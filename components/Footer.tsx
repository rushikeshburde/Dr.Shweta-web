import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div>
<<<<<<< HEAD
            <div className="flex items-center gap-4 mb-6">
              <img
                src="logo dr.png"
                alt="Dr. Shweta Logo"
                className="h-20 w-auto object-contain flex-shrink-0"
              />

=======
            <div className="flex flex-col items-start gap-3 mb-6">
              <img 
                src="logo dr.png" 
                alt="Dr. Shweta Logo" 
                className="h-16 w-auto object-contain" 
              />
              <span className="text-lg md:text-xl font-bold text-white">DR.Shweta Dubey</span>
>>>>>>> 1058cc407fdaf62afafdc9b90d42e5892e307f43
            </div>
            <p className="mb-6 text-slate-400">
              Providing world-class healthcare with a focus on patient comfort and advanced medical treatments.
            </p>
            <div className="flex space-x-4">
              <SocialLink icon={<Facebook size={20} />} />
              <SocialLink icon={<Twitter size={20} />} />
              <SocialLink icon={<Instagram size={20} />} />
              <SocialLink icon={<Linkedin size={20} />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Our Doctors</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Appointment</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 flex-shrink-0" size={20} />
                <span>123 Medical Center Dr,<br /> Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500 flex-shrink-0" size={20} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500 flex-shrink-0" size={20} />
                <span>DR.Shweta Dubey.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold mb-6">Working Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span className="text-white">8:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-primary-500">Emergency Only</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dr. Shweta Dubey. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ icon }: { icon: React.ReactNode }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary-500 hover:text-white transition-all duration-300">
    {icon}
  </a>
);

export default Footer;

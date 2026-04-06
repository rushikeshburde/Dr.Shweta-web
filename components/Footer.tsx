import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';

const logo = '/logo dr.png';

const Footer = () => {
  return (
    <footer className="bg-primary-900 text-slate-100 pt-10 pb-10 border-t border-primary-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          {/* Brand */}
          <div className="text-center md:text-left">
            <Link to="/" className="inline-block mb-6 mx-auto md:mx-0">
              <img
                src={logo}
                alt="Dr. Shweta Logo"
                className="h-20 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="mb-6 text-slate-200/80">
              Providing world-class healthcare with a focus on patient comfort and advanced medical treatments.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <SocialLink icon={<Facebook size={20} />} />
              <SocialLink icon={<Twitter size={20} />} />
              <SocialLink icon={<Instagram size={20} />} />
              <SocialLink icon={<Linkedin size={20} />} />
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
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
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                <MapPin className="text-primary-500 flex-shrink-0" size={20} />
                <span>123 Medical Center Dr,<br /> Beverly Hills, CA 90210</span>
              </li>
              <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                <Phone className="text-primary-500 flex-shrink-0" size={20} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                <Mail className="text-primary-500 flex-shrink-0" size={20} />
                <span className="break-all md:break-normal">connect@drshwetaempowers.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold mb-6">Working Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span className="text-white">12:00 PM - 2:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sat - Sun</span>
                <span className="text-white">12:00 PM - 5:00 PM</span>
              </li>

            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-300/50">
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
  <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center text-slate-100 hover:bg-rose-400 hover:text-white transition-all duration-300">
    {icon}
  </a>
);

export default Footer;

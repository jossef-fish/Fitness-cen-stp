
import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, MapPin, Phone, Clock, Mail, Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { Icon: Instagram, href: "https://www.instagram.com/_thefitnesscenter_?igsh=MTc4aGZrazI3NGd0dQ==" },
    { Icon: Facebook, href: "https://share.google/s5VgyXQip06twfCGH" }
  ];

  return (
    <footer className="bg-[#020202] text-white pt-64 pb-20 border-t border-white/5 relative overflow-hidden selection:bg-orange-600">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-600/30 to-transparent"></div>
      
      <div className="max-w-[1800px] mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-48">
          
          {/* Brand Vision */}
          <div className="lg:col-span-5 space-y-12">
            <Link to="/" className="flex items-center space-x-6 group">
              <div className="bg-orange-600 p-4 rounded-3xl shadow-[0_0_40px_rgba(255,95,31,0.3)] group-hover:rotate-180 transition-transform duration-1000">
                <Dumbbell className="text-white" size={40} />
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black font-oswald tracking-tighter leading-none">THE FITNESS CENTER</span>
                <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.5em] mt-1">Sitapur Premium Ecosystem</span>
              </div>
            </Link>
            <p className="text-2xl text-white/30 leading-relaxed font-light max-w-xl">
              Engineering the next generation of human performance through precision architecture and elite biological coaching since 2021.
            </p>
            <div className="flex space-x-10">
              {socialLinks.map(({ Icon, href }, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -5, color: '#ff5f1f' }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/20 transition-colors"
                >
                  <Icon size={28} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="lg:col-span-3 space-y-12">
            <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-orange-600">Navigation Matrix</h4>
            <ul className="space-y-8">
              {[
                { name: 'About Center', path: '/about' },
                { name: 'The Systems', path: '/services' },
                { name: 'Concierge', path: '/contact' },
                { name: 'Join The Elite', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-white/40 hover:text-white transition-all uppercase font-black text-sm tracking-[0.2em] flex items-center group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Coordinates */}
          <div className="lg:col-span-4 space-y-12">
            <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-orange-600">Global Coordinates</h4>
            <ul className="space-y-10 text-white/30 text-sm font-bold tracking-widest uppercase">
              <li className="flex items-start space-x-6 group">
                <MapPin className="text-orange-600 flex-shrink-0 group-hover:scale-110 transition-transform" size={24} />
                <span className="leading-relaxed group-hover:text-white transition-colors">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-6 group">
                <Phone className="text-orange-600 flex-shrink-0 group-hover:scale-110 transition-transform" size={24} />
                <span className="group-hover:text-white transition-colors">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center space-x-6 group">
                <Mail className="text-orange-600 flex-shrink-0 group-hover:scale-110 transition-transform" size={24} />
                <span className="truncate group-hover:text-white transition-colors">{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-start space-x-6 group">
                <Clock className="text-orange-600 flex-shrink-0 group-hover:scale-110 transition-transform" size={24} />
                <div className="group-hover:text-white transition-colors">
                  <p className="text-white mb-1">MON — SAT</p>
                  <p className="text-white/20">05:30 — 22:00 IST</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/10 text-[10px] font-black uppercase tracking-[0.6em]">
            © {new Date().getFullYear()} PREMIA FITNESS SITAPUR • ALL SYSTEMS SECURED
          </p>
          <div className="flex space-x-12 text-white/10 text-[9px] font-black uppercase tracking-[0.4em]">
            <a href="#" className="hover:text-white/30 transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-white/30 transition-colors">Legal Mandate</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

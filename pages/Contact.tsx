
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="flex flex-col bg-[#020202] pt-32 selection:bg-orange-600 selection:text-white">
      {/* Header */}
      <section className="py-40 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-orange-600 font-black tracking-[0.8em] text-[10px] mb-10 block uppercase"
          >
            Intake Protocol
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-7xl md:text-[12rem] font-black font-oswald uppercase mb-12 tracking-tighter leading-[0.8]"
          >
            INITIATE <br/><span className="text-orange-600">CONTACT.</span>
          </motion.h1>
          <p className="text-2xl text-white/30 max-w-4xl mx-auto font-light leading-relaxed tracking-tight">
            Our specialized intake consultants are ready to architect your evolution. Reach out to start your transformation.
          </p>
        </div>
      </section>

      <section className="py-48">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            
            {/* Contact Info - Coordinates */}
            <div className="space-y-24">
              <div>
                <h2 className="text-5xl font-black font-oswald uppercase mb-16 tracking-tighter">THE <span className="text-orange-600">COORDINATES.</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <TiltCard>
                    <div className="glass-premium p-12 rounded-[4rem] border border-white/5 hover:border-orange-600/30 transition-all h-full">
                      <MapPin className="text-orange-600 mb-8" size={36} />
                      <h4 className="font-black font-oswald text-xl mb-4 tracking-tight uppercase">Base Station</h4>
                      <p className="text-white/40 text-sm leading-relaxed font-light">{CONTACT_INFO.address}</p>
                    </div>
                  </TiltCard>
                  <TiltCard>
                    <div className="glass-premium p-12 rounded-[4rem] border border-white/5 hover:border-orange-600/30 transition-all h-full">
                      <Phone className="text-orange-600 mb-8" size={36} />
                      <h4 className="font-black font-oswald text-xl mb-4 tracking-tight uppercase">Direct Link</h4>
                      <p className="text-white/40 text-sm leading-relaxed font-light">{CONTACT_INFO.phone}</p>
                    </div>
                  </TiltCard>
                  <TiltCard>
                    <div className="glass-premium p-12 rounded-[4rem] border border-white/5 hover:border-orange-600/30 transition-all h-full">
                      <Mail className="text-orange-600 mb-8" size={36} />
                      <h4 className="font-black font-oswald text-xl mb-4 tracking-tight uppercase">Secure Comms</h4>
                      <p className="text-white/40 text-sm leading-relaxed font-light truncate">{CONTACT_INFO.email}</p>
                    </div>
                  </TiltCard>
                  <TiltCard>
                    <div className="glass-premium p-12 rounded-[4rem] border border-white/5 hover:border-orange-600/30 transition-all h-full">
                      <Clock className="text-orange-600 mb-8" size={36} />
                      <h4 className="font-black font-oswald text-xl mb-4 tracking-tight uppercase">Active Cycle</h4>
                      <p className="text-white/40 text-sm leading-relaxed font-light">{CONTACT_INFO.hours}</p>
                    </div>
                  </TiltCard>
                </div>
              </div>

              {/* Response Promise */}
              <div className="relative p-16 rounded-[5rem] overflow-hidden group">
                <div className="absolute inset-0 bg-orange-600/5 group-hover:bg-orange-600/10 transition-colors"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start space-y-10 md:space-y-0 md:space-x-12">
                  <div className="w-20 h-20 bg-orange-600/20 rounded-3xl flex items-center justify-center text-orange-600">
                    <Zap size={40} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black font-oswald tracking-tight mb-4">THE 24H PROMISE</h3>
                    <p className="text-xl text-white/50 font-light leading-relaxed">
                      Every inquiry is processed within a single circadian cycle. We respect the urgency of your ambition.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form - Elite Intake */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-b from-orange-600 to-transparent opacity-20 blur-3xl rounded-[5rem]"></div>
              <div className="relative glass-premium p-16 md:p-24 rounded-[5rem] border border-white/10">
                <h3 className="text-4xl font-black font-oswald mb-16 tracking-tighter uppercase">Intake <span className="text-orange-600">Form.</span></h3>
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-orange-600/10 text-orange-500 p-16 rounded-[4rem] text-center space-y-8"
                  >
                    <div className="w-24 h-24 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(255,95,31,0.4)]">
                      <ShieldCheck size={48} />
                    </div>
                    <h4 className="text-4xl font-black font-oswald tracking-tight">INTAKE SECURED</h4>
                    <p className="text-xl font-light">Your data has been prioritized. Expect a contact from our lead architect within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-12">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Candidate Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-7 focus:bg-white/10 focus:border-orange-600/50 transition-all outline-none text-xl font-light"
                        placeholder="Ex: Aman Verma"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-4">
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Secure Phone</label>
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-7 focus:bg-white/10 focus:border-orange-600/50 transition-all outline-none text-xl font-light"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div className="space-y-4">
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Digital Mail</label>
                        <input 
                          type="email" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-7 focus:bg-white/10 focus:border-orange-600/50 transition-all outline-none text-xl font-light"
                          placeholder="name@domain.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Selected System</label>
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-7 focus:bg-white/10 focus:border-orange-600/50 transition-all outline-none text-xl font-light appearance-none"
                      >
                        <option className="bg-zinc-900">General Inquiry</option>
                        <option className="bg-zinc-900">Zumba Evolution</option>
                        <option className="bg-zinc-900">Aerobics Protocol</option>
                        <option className="bg-zinc-900">Elite Personal Training</option>
                        <option className="bg-zinc-900">Nutrition Intelligence</option>
                        <option className="bg-zinc-900">Steel Synthesis (Weight Training)</option>
                      </select>
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Ambition Details</label>
                      <textarea 
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-[3rem] px-8 py-8 focus:bg-white/10 focus:border-orange-600/50 transition-all outline-none resize-none text-xl font-light"
                        placeholder="Define your goals..."
                      ></textarea>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-orange-600 text-white py-8 rounded-[3rem] font-black text-xl tracking-tight hover:bg-white hover:text-black transition-all flex items-center justify-center space-x-4 shadow-2xl"
                    >
                      <span className="uppercase">Submit Application</span>
                      <ArrowRight size={24} />
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

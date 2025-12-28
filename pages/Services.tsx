
import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  CheckCircle2, 
  Wind, 
  Music, 
  Users, 
  Dumbbell, 
  Apple, 
  Bike,
  ArrowRight
} from 'lucide-react';
import { SERVICES } from '../constants';
import { motion, useScroll, useTransform } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const Services: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  const getIcon = (id: string) => {
    switch (id) {
      case 'aerobics': return <Wind size={40} />;
      case 'zumba': return <Music size={40} />;
      case 'personal-training': return <Users size={40} />;
      case 'weight-training': return <Dumbbell size={40} />;
      case 'nutrition': return <Apple size={40} />;
      case 'cycling': return <Bike size={40} />;
      default: return null;
    }
  };

  const getServiceImage = (id: string) => {
    switch (id) {
      case 'aerobics': return 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=1200';
      case 'zumba': return 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&q=80&w=1200';
      case 'personal-training': return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1200';
      case 'weight-training': return 'https://images.unsplash.com/photo-1581009146145-b5ef03a74b1f?auto=format&fit=crop&q=80&w=1200';
      case 'nutrition': return 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1200';
      case 'cycling': return 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&q=80&w=1200';
      default: return 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200';
    }
  };

  return (
    <div className="flex flex-col bg-[#020202] pt-32 selection:bg-orange-600 selection:text-white">
      {/* Immersive Header */}
      <section className="py-48 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,95,31,0.15),transparent_70%)]"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-orange-600 font-black tracking-[0.8em] text-[10px] mb-10 block uppercase"
          >
            Proprietary Methodologies
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-7xl md:text-[12rem] font-black font-oswald uppercase mb-12 tracking-tighter leading-[0.8] text-white"
          >
            THE <br/><span className="text-orange-600">SYSTEMS.</span>
          </motion.h1>
          <p className="text-2xl text-white/30 max-w-4xl mx-auto font-light leading-relaxed tracking-tight">
            Scientific protocols designed for maximum biomechanical efficiency and biological optimization.
          </p>
        </div>
      </section>

      {/* Systems List */}
      <section className="py-48 bg-zinc-950/30">
        <div className="max-w-[1600px] mx-auto px-8 space-y-64">
          {SERVICES.map((s, i) => (
            <div 
              key={s.id} 
              id={s.id} 
              className={`flex flex-col lg:flex-row gap-24 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image with 3D Float */}
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-full lg:w-3/5"
              >
                <TiltCard>
                  <div className="relative rounded-[5rem] overflow-hidden border border-white/5 shadow-2xl group">
                    <img 
                      src={getServiceImage(s.id)} 
                      alt={s.title} 
                      className="w-full aspect-[16/10] object-cover brightness-[0.4] group-hover:scale-105 transition-transform duration-[3000ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent"></div>
                    <div className="absolute top-12 left-12 glass-premium p-6 rounded-3xl text-orange-600 shadow-2xl">
                      {getIcon(s.id)}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>

              {/* Technical Specifications */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-full lg:w-2/5 space-y-12"
              >
                <div>
                  <span className="text-orange-600 font-black text-[10px] tracking-[0.4em] uppercase mb-6 block">Protocol {i + 1}</span>
                  <h2 className="text-6xl font-black font-oswald uppercase text-white mb-8 tracking-tighter leading-none">{s.title}</h2>
                  <p className="text-white/40 text-xl font-light leading-relaxed italic">
                    {s.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {s.benefits.map((benefit, idx) => (
                    <motion.div 
                      key={idx} 
                      whileHover={{ x: 20 }}
                      className="flex items-center space-x-6 glass-premium p-8 rounded-[2.5rem] border border-white/5 hover:border-orange-600/30 transition-all cursor-default"
                    >
                      <div className="w-10 h-10 rounded-full bg-orange-600/10 flex items-center justify-center text-orange-600">
                        <CheckCircle2 size={20} />
                      </div>
                      <span className="font-bold text-white/80 uppercase tracking-widest text-xs">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Note (Alternative Pricing Section) */}
      <section className="py-64 relative overflow-hidden bg-black">
        <div className="max-w-[1200px] mx-auto px-8 text-center relative z-10">
          <div className="w-24 h-[1px] bg-orange-600 mx-auto mb-16"></div>
          <h2 className="text-5xl md:text-8xl font-black font-oswald uppercase mb-12 tracking-tighter">ACCESS <span className="text-orange-600">TIERS.</span></h2>
          <p className="text-2xl text-white/40 max-w-3xl mx-auto font-light leading-relaxed mb-20 tracking-tight">
            We operate on a legacy-based membership model. Every system is accessible via monthly enrollment. Our focus is long-term biological ROI.
          </p>
          <div className="flex flex-wrap justify-center gap-12 text-white/20 font-black uppercase tracking-[0.4em] text-xs">
            <span>• Full Facility Access</span>
            <span>• Expert Strategy Sessions</span>
            <span>• Medical Grade Hygiene</span>
            <span>• No Shortcuts</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

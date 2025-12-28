
import React from 'react';
// Added missing Link import from react-router-dom
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Heart, Award, CheckCircle, ArrowRight, Trophy, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { TEAM } from '../constants';
import TiltCard from '../components/TiltCard';

const About: React.FC = () => {
  return (
    <div className="flex flex-col bg-[#020202] pt-32 selection:bg-orange-600 selection:text-white">
      {/* Cinematic Header Section */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#ff5f1f,transparent_50%)]"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-orange-600 font-black tracking-[0.6em] text-[11px] mb-10 block uppercase"
          >
            The Origin Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            className="text-7xl md:text-[10rem] font-black font-oswald uppercase mb-12 tracking-tighter leading-none"
          >
            THE <span className="text-orange-600">ARCHITECTS.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl text-white/40 max-w-4xl mx-auto font-light leading-relaxed tracking-tight"
          >
            Founded in 2021, we brought a vision of surgical-grade fitness to Sitapur. We don't just sell memberships; we engineer biological legacies.
          </motion.p>
        </div>
      </section>

      {/* Story & Mission with 3D Depth */}
      <section className="py-48 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <TiltCard>
                <div className="relative rounded-[5rem] overflow-hidden border border-white/10 group h-[600px]">
                  <img 
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200" 
                    alt="The Facility" 
                    className="w-full h-full object-cover brightness-[0.4] group-hover:scale-105 transition-transform duration-[2000ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  <div className="absolute bottom-12 left-12">
                    <span className="text-orange-600 font-black text-xs tracking-widest block mb-2">SITAPUR FACILITY</span>
                    <h3 className="text-3xl font-black font-oswald text-white">THE STEEL SANCTUARY</h3>
                  </div>
                </div>
              </TiltCard>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-600/10 blur-[80px] rounded-full -z-10"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-16"
            >
              <div>
                <h2 className="text-5xl font-black font-oswald uppercase mb-8 text-orange-600 tracking-tighter">OUR LINEAGE</h2>
                <p className="text-xl text-white/50 leading-relaxed font-light">
                  While others compete on convenience, we compete on conviction. The Fitness Center was established to bridge the gap between high-end professional coaching and the warmth of a family environment. Every square inch of our facility is optimized for one outcome: <span className="text-white font-bold italic">Results.</span>
                </p>
              </div>
              
              <div className="glass-premium p-12 rounded-[4rem] border-l-8 border-orange-600 transform transition-transform hover:scale-[1.02] duration-500">
                <div className="flex items-center space-x-6 mb-8">
                  <Target className="text-orange-600" size={32} />
                  <h3 className="text-3xl font-black font-oswald tracking-tight">THE MANDATE</h3>
                </div>
                <p className="text-xl text-white/70 font-light leading-relaxed">
                  To empower the citizens of Sitapur with elite-level fitness infrastructure and nutrition intelligence, fostering a community of peak performers.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values: Glass Tiles */}
      <section className="py-64 bg-zinc-950">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-40">
            <h2 className="text-6xl md:text-[8rem] font-black font-oswald tracking-tighter leading-none">THE CORE <span className="text-orange-600">DOCTRINES.</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: "Personal Focus", icon: <Heart className="text-orange-600" size={32} />, desc: "Engineering tailored experiences over overcrowding." },
              { title: "Safe Protocol", icon: <ShieldCheck className="text-orange-600" size={32} />, desc: "Medical-grade safety standards in every motion." },
              { title: "Pure Strategy", icon: <Target className="text-orange-600" size={32} />, desc: "Scientific consistency over short-term shortcuts." },
              { title: "Total Integrity", icon: <CheckCircle className="text-orange-600" size={32} />, desc: "Unwavering respect for the human transformation journey." }
            ].map((v, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-premium p-12 rounded-[4rem] group hover:bg-orange-600/5 transition-all duration-700 text-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="mb-10 flex justify-center group-hover:scale-125 transition-transform duration-500 relative z-10">{v.icon}</div>
                <h4 className="font-black text-2xl font-oswald mb-6 tracking-tight relative z-10">{v.title}</h4>
                <p className="text-white/40 text-sm leading-loose font-light relative z-10">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Elite Coaching Team */}
      <section className="py-64 bg-[#020202]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-40 gap-10">
            <div className="max-w-3xl">
              <span className="text-orange-600 font-black tracking-[0.6em] text-[11px] mb-8 block uppercase">The Human Factor</span>
              <h2 className="text-6xl md:text-[8rem] font-black font-oswald tracking-tighter leading-none mb-10">THE <br/><span className="text-orange-600">INTELLECT.</span></h2>
              <p className="text-white/40 text-xl font-light leading-relaxed">Our trainers are architects of human potential, combining scientific methodology with relentless empathy.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {TEAM.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group"
              >
                <TiltCard>
                  <div className="glass-premium p-16 rounded-[5rem] border border-white/5 transition-all duration-700 group-hover:border-orange-600/20">
                    <div className="w-24 h-24 bg-orange-600/10 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500">
                      {i === 0 ? <Award size={40} /> : i === 1 ? <Users size={40} /> : <Zap size={40} />}
                    </div>
                    <h4 className="text-3xl font-black font-oswald mb-2 text-white">{member.name}</h4>
                    <p className="text-orange-600 font-black uppercase text-[10px] tracking-[0.4em] mb-8">{member.role}</p>
                    <p className="text-white/40 font-light leading-relaxed">{member.description}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final 3D Call to Action */}
      <section className="py-80 relative overflow-hidden text-center bg-zinc-950">
        <div className="max-w-4xl mx-auto px-8 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-[10rem] font-black font-oswald tracking-tighter leading-[0.85] mb-20"
          >
            BECOME <br/> <span className="text-orange-600">UNSTOPPABLE.</span>
          </motion.h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/contact" className="inline-flex items-center space-x-6 bg-white text-black px-24 py-10 rounded-full font-black text-2xl uppercase tracking-tighter hover:bg-orange-600 hover:text-white transition-all shadow-[0_0_80px_rgba(255,255,255,0.1)]">
              <span>START LEGACY</span>
              <ArrowRight size={32} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;

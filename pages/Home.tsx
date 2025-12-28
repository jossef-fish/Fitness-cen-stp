
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Star, 
  Users, 
  Award, 
  ShieldCheck, 
  Dumbbell,
  Wind,
  Music,
  Bike,
  Apple,
  Trophy
} from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { SERVICES, TESTIMONIALS } from '../constants';
import TiltCard from '../components/TiltCard';

const Home: React.FC = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

  // 3D Scene transformations
  const mainRotateX = useTransform(smoothProgress, [0, 1], [0, 8]);
  
  // Volumetric Hero layers
  const bgY = useTransform(smoothProgress, [0, 0.4], ["0%", "30%"]);
  const bgScale = useTransform(smoothProgress, [0, 0.4], [1.1, 1]);
  const contentY = useTransform(smoothProgress, [0, 0.4], ["0%", "-20%"]);
  const contentZ = useTransform(smoothProgress, [0, 0.4], [0, 200]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);
  const heroBlur = useTransform(smoothProgress, [0, 0.2], ["blur(0px)", "blur(20px)"]);

  const serviceImages: Record<string, string> = {
    'aerobics': 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800',
    'zumba': 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&q=80&w=800',
    'personal-training': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800',
    'weight-training': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    'nutrition': 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    'cycling': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&q=80&w=800'
  };

  const titleWords = ["BEYOND", "LIMITS."];

  return (
    <motion.div 
      ref={containerRef}
      style={{ rotateX: mainRotateX }}
      className="flex flex-col bg-[#020202] section-3d-stage origin-top"
    >
      {/* Cinematic Volumetric Hero */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Deep Layer (Background) */}
        <motion.div 
          style={{ y: bgY, scale: bgScale, opacity: heroOpacity, filter: heroBlur }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
            alt="Elite Gym Environment" 
            className="w-full h-full object-cover brightness-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-[#020202]"></div>
        </motion.div>

        {/* Mid Layer (Content) */}
        <div className="max-w-[1400px] mx-auto px-8 relative z-10 text-center">
          <motion.div
            style={{ y: contentY, z: contentZ, transformStyle: "preserve-3d" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-10 backdrop-blur-xl"
            >
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-ping"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.6em] text-white/60">Legacy Architecture • Sitapur</span>
            </motion.div>

            <h1 className="flex flex-col items-center">
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8, rotateX: 45 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  transition={{ 
                    duration: 1.2, 
                    delay: 0.8 + (i * 0.2), 
                    ease: [0.22, 1, 0.36, 1] 
                  }}
                  className={`text-[12vw] md:text-[14rem] font-black font-oswald leading-[0.85] tracking-[-0.06em] ${i === 1 ? 'text-orange-600 orange-glow-heavy' : 'text-white'}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, delay: 1.5 }}
              className="text-white/40 text-lg md:text-2xl max-w-3xl mx-auto font-light mb-16 tracking-tight leading-relaxed mt-10"
            >
              Engineering biological resilience through precision motion and elite architecture. Join the top 1% of Sitapur's fitness ecosystem.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-8"
            >
              <Link to="/contact" className="group relative bg-orange-600 text-white px-16 py-7 rounded-full font-black text-xs uppercase tracking-[0.3em] overflow-hidden shadow-[0_0_60px_rgba(255,95,31,0.3)] transition-all hover:scale-105">
                <span className="relative z-10 flex items-center">
                  INITIATE GROWTH <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-20"></div>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Progress Line */}
        <div className="absolute left-12 bottom-20 hidden lg:flex flex-col items-center space-y-4 opacity-20">
          <span className="text-[9px] font-black uppercase tracking-[0.4em] [writing-mode:vertical-lr] rotate-180">Discovery</span>
          <motion.div 
            className="w-[1px] h-24 bg-white origin-top"
            style={{ scaleY: smoothProgress }}
          />
        </div>
      </section>

      {/* Volumetric Stats Grid */}
      <section className="relative z-20 -mt-24 px-8 pb-32">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { label: 'Founded', val: '2021', icon: <Trophy size={28}/> },
            { label: 'Engineering', val: 'Elite Coaches', icon: <Award size={28}/> },
            { label: 'Legacy', val: '500+ Results', icon: <Users size={28}/> },
            { label: 'Standard', val: 'Medical Grade', icon: <ShieldCheck size={28}/> }
          ].map((item, i) => (
            <TiltCard key={i}>
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-premium p-12 rounded-[4rem] text-center group hover:border-orange-600/40 transition-all duration-700"
              >
                <div className="text-orange-600 mb-6 flex justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  {item.icon}
                </div>
                <div className="text-5xl font-black font-oswald text-white mb-3 tracking-tighter">{item.val}</div>
                <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.5em]">{item.label}</div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* The Modalities (Services) Gallery */}
      <section className="py-64 bg-[#020202]">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="flex flex-col md:flex-row items-end justify-between mb-40 gap-12">
            <div className="max-w-4xl">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-orange-600 font-black tracking-[0.6em] text-[10px] mb-8 block uppercase"
              >
                Engineered Performance
              </motion.span>
              <h2 className="text-7xl md:text-[10rem] font-black font-oswald leading-[0.8] tracking-tighter">THE <span className="text-orange-600">SYSTEMS.</span></h2>
            </div>
            <p className="text-white/30 text-xl font-light max-w-md leading-relaxed">
              Curated biological intervention protocols designed for maximum efficiency and aesthetic refinement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {SERVICES.map((s, idx) => (
              <motion.div 
                key={s.id}
                initial={{ opacity: 0, scale: 0.95, z: -100 }}
                whileInView={{ opacity: 1, scale: 1, z: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: idx * 0.1 }}
              >
                <TiltCard className="h-[750px]">
                  <div className="relative h-full w-full overflow-hidden rounded-[5rem] group border border-white/5 bg-zinc-900/40">
                    <img 
                      src={serviceImages[s.id]} 
                      alt={s.title} 
                      className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:scale-110 group-hover:brightness-[0.25] transition-all duration-[2000ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                    
                    {/* Floating Icons Layer */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 overflow-hidden">
                       <div className="absolute top-10 right-10 text-orange-600/20 scale-[4]">
                          {s.id === 'aerobics' && <Wind size={64} />}
                          {s.id === 'zumba' && <Music size={64} />}
                          {s.id === 'personal-training' && <Users size={64} />}
                          {s.id === 'weight-training' && <Dumbbell size={64} />}
                          {s.id === 'nutrition' && <Apple size={64} />}
                          {s.id === 'cycling' && <Bike size={64} />}
                       </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-16">
                      <div className="w-20 h-20 glass-premium rounded-3xl flex items-center justify-center mb-10 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-2xl">
                         {s.id === 'aerobics' && <Wind size={36} />}
                         {s.id === 'zumba' && <Music size={36} />}
                         {s.id === 'personal-training' && <Users size={36} />}
                         {s.id === 'weight-training' && <Dumbbell size={36} />}
                         {s.id === 'nutrition' && <Apple size={36} />}
                         {s.id === 'cycling' && <Bike size={36} />}
                      </div>
                      <h3 className="text-5xl font-black font-oswald text-white mb-6 tracking-tighter">{s.title}</h3>
                      <p className="text-white/40 mb-12 text-base leading-relaxed font-light opacity-80 group-hover:opacity-100 transition-opacity">
                        {s.description}
                      </p>
                      <Link to={`/services#${s.id}`} className="inline-flex items-center text-orange-500 font-black text-[11px] tracking-[0.4em] uppercase group/btn">
                        System Protocol <ArrowRight size={14} className="ml-3 group-hover/btn:translate-x-3 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Gravity (Testimonials) */}
      <section className="py-64 relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#ff5f1f10,transparent_70%)]"></div>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className="text-center mb-40">
            <h2 className="text-6xl md:text-[8rem] font-black font-oswald tracking-tighter leading-none mb-10">VOICES OF <br/><span className="text-orange-600">EVOLUTION.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-premium p-16 rounded-[5rem] group hover:border-orange-600/30 transition-all duration-1000 relative"
              >
                <div className="absolute top-10 right-10 text-orange-600/5 text-9xl font-black pointer-events-none">"</div>
                <div className="text-orange-500 mb-10 flex space-x-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-2xl text-white/80 font-light leading-relaxed mb-16 italic tracking-tight">"{t.comment}"</p>
                <div className="flex items-center space-x-8">
                  <div className="w-20 h-20 rounded-[2.5rem] bg-gradient-to-br from-orange-600 to-black p-[2px]">
                    <div className="w-full h-full rounded-[2.5rem] bg-zinc-900 flex items-center justify-center font-black text-3xl text-orange-600">
                      {t.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-white text-xl tracking-tight mb-1">{t.name}</h4>
                    <p className="text-orange-500 font-black uppercase text-[10px] tracking-[0.4em]">{t.program}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Final Revelation (CTA) */}
      <section className="py-80 relative overflow-hidden text-center">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ scale: 1.2 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover brightness-[0.08]" 
            alt="Gym Final" 
          />
        </motion.div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, z: -100 }}
            whileInView={{ opacity: 1, z: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-7xl md:text-[14rem] font-black font-oswald leading-[0.8] mb-12 tracking-tighter">
              BORN IN <span className="text-orange-600">STEEL.</span><br/>
              LIVING IN LEGACY.
            </h2>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Link to="/contact" className="relative block group bg-white text-black px-24 py-10 rounded-[3rem] font-black text-2xl uppercase tracking-tighter overflow-hidden">
              <span className="relative z-10">RESERVE YOUR EVOLUTION</span>
              <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </Link>
          </motion.div>
          
          <p className="mt-20 text-white/10 font-black uppercase tracking-[1em] text-[10px]">THE ELITE STANDARD OF SITAPUR • MMXXI</p>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;

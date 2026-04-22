import { motion } from "motion/react";
import { ChevronRight, Play, Star, Shield, Zap, Activity } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-medical-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-medical-light text-medical-blue text-sm font-semibold mb-8"
          >
            <Zap size={16} />
            <span>The Future of Healthcare Management</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-8"
          >
            Synckraft <span className="text-gradient">Healthcare OS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-600 mb-10 leading-relaxed"
          >
            A complete digital operating system designed to streamline clinics, 
            hospitals, and healthcare businesses. Empowering doctors, delighting patients.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-medical-blue text-white rounded-full text-lg font-bold hover:bg-medical-dark transition-all shadow-xl shadow-medical-blue/20 flex items-center justify-center gap-2 group"
            >
              Book Demo
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full text-lg font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <Play size={20} className="fill-current" />
              Watch Video
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex items-center justify-center gap-8 text-slate-400"
          >
            <div className="flex items-center gap-2">
              <Shield size={20} />
              <span className="text-sm font-medium">HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Star size={20} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">4.9/5 Rating</span>
            </div>
          </motion.div>
        </div>

        {/* Animated Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.3 }}
          className="mt-20 relative group"
        >
          <motion.div 
            whileHover={{ y: -10, rotateX: 2, rotateY: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative mx-auto max-w-5xl rounded-3xl overflow-hidden shadow-2xl shadow-medical-blue/20 border border-slate-200 bg-slate-950 perspective-1000"
          >
            {/* Main Dashboard Image */}
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200&h=800" 
              alt="Synckraft Digital Hospital OS" 
              className="w-full h-auto transition-transform duration-1000 group-hover:scale-[1.05] opacity-80"
              referrerPolicy="no-referrer"
            />
            
            {/* Digital Hospital HUD Overlays */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {/* Scanning Line with Glow */}
              <motion.div 
                animate={{ top: ["-10%", "110%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[1px] bg-medical-blue/50 z-10"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-medical-blue/40 to-transparent h-20 -translate-y-1/2" />
                <div className="absolute left-0 right-0 h-[2px] bg-medical-blue shadow-[0_0_20px_rgba(15,98,254,0.8)]" />
              </motion.div>
              
              {/* Technical Grid Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(15,98,254,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,98,254,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(15,98,254,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,98,254,0.02)_1px,transparent_1px)] bg-[size:8px_8px]" />
              
              {/* Corner Accents with Digital Labels */}
              <div className="absolute top-6 left-6 flex flex-col gap-1">
                <div className="w-12 h-12 border-t-2 border-l-2 border-medical-blue/60 rounded-tl-sm" />
                <span className="text-[8px] font-mono text-medical-blue/60 tracking-widest uppercase">SYS_ACTIVE</span>
              </div>
              <div className="absolute top-6 right-6 flex flex-col items-end gap-1">
                <div className="w-12 h-12 border-t-2 border-r-2 border-medical-blue/60 rounded-tr-sm" />
                <span className="text-[8px] font-mono text-medical-blue/60 tracking-widest uppercase">LATENCY: 12ms</span>
              </div>
              <div className="absolute bottom-6 left-6 flex flex-col-reverse gap-1">
                <div className="w-12 h-12 border-b-2 border-l-2 border-medical-blue/60 rounded-bl-sm" />
                <span className="text-[8px] font-mono text-medical-blue/60 tracking-widest uppercase">SECURE_LINK</span>
              </div>
              <div className="absolute bottom-6 right-6 flex flex-col-reverse items-end gap-1">
                <div className="w-12 h-12 border-b-2 border-r-2 border-medical-blue/60 rounded-br-sm" />
                <span className="text-[8px] font-mono text-medical-blue/60 tracking-widest uppercase">v2.4.0_STABLE</span>
              </div>

              {/* Center Crosshair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 opacity-20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-medical-blue" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-medical-blue" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-medical-blue" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-medical-blue" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-medical-blue" />
              </div>
            </div>

            {/* Advanced Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 via-transparent to-medical-blue/10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/60 pointer-events-none" />

            {/* Floating UI Elements */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, -2, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-16 hidden lg:block p-5 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-64 z-20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-medical-blue/10 text-medical-blue flex items-center justify-center relative overflow-hidden">
                  <Activity size={24} />
                  <motion.div 
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time Vitals</div>
                  <div className="text-sm font-bold text-slate-900">Patient ID: #8824</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <div className="h-1 w-16 bg-slate-100 rounded" />
                    <div className="h-1 w-12 bg-slate-100 rounded" />
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-soft-green">Normal</span>
                    <span className="text-xl font-display font-bold text-slate-900">72 <span className="text-[10px] text-slate-400 font-sans">BPM</span></span>
                  </div>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: ["30%", "85%", "60%", "90%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full bg-gradient-to-r from-medical-blue to-teal-accent"
                  />
                </div>
              </div>
            </motion.div>

            {/* Doctor Profile Card */}
            <motion.div
              animate={{ x: [0, 15, 0], y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-12 right-12 hidden lg:flex items-center gap-4 p-4 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 z-30 group/card"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-medical-blue/20 animate-ping" />
                <img 
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200" 
                  alt="Doctor" 
                  className="w-12 h-12 rounded-full border-2 border-medical-blue object-cover relative z-10"
                  referrerPolicy="no-referrer"
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -bottom-1 -right-1 w-4 h-4 bg-soft-green rounded-full border-2 border-white z-20" 
                />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Dr. James Wilson</div>
                <div className="text-[10px] text-medical-blue font-bold uppercase tracking-wider">On Duty • Surgery</div>
                <div className="mt-1 flex gap-1">
                  {[1, 2, 3].map(i => <div key={i} className="w-3 h-1 bg-medical-blue/20 rounded-full" />)}
                </div>
              </div>
            </motion.div>

            {/* Nurse Profile Card */}
            <motion.div
              animate={{ x: [0, -15, 0], y: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-12 left-12 hidden lg:flex items-center gap-4 p-4 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 z-30"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200" 
                  alt="Nurse" 
                  className="w-12 h-12 rounded-full border-2 border-teal-accent object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-soft-green rounded-full border-2 border-white" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Nurse Sarah Chen</div>
                <div className="text-[10px] text-teal-accent font-bold uppercase tracking-wider">Emergency Response</div>
                <div className="mt-1 text-[9px] text-slate-400 font-medium italic">"Patient care is priority"</div>
              </div>
            </motion.div>

            {/* Queue Status / Data Stream */}
            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 -right-16 hidden lg:block p-6 bg-slate-950/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800 w-72 z-20"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Hospital Load</span>
                  <span className="text-sm font-bold text-white">Active Queue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-soft-green animate-pulse" />
                  <span className="text-[10px] font-bold text-soft-green uppercase">Live</span>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Sarah Jenkins", time: "10:30 AM", type: "Checkup", color: "bg-medical-blue" },
                  { name: "Michael Chen", time: "11:00 AM", type: "Emergency", color: "bg-red-500" },
                  { name: "Robert Fox", time: "11:15 AM", type: "Consult", color: "bg-teal-accent" }
                ].map((p, i) => (
                  <div key={i} className="flex items-center gap-4 group/item cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl ${p.color}/10 flex items-center justify-center text-xs font-bold text-white transition-colors group-hover/item:bg-white/10`}>
                      {p.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div className="text-xs font-bold text-white group-hover/item:text-medical-blue transition-colors">{p.name}</div>
                        <div className="text-[9px] text-white/30 font-mono">{p.time}</div>
                      </div>
                      <div className="text-[9px] text-white/50 mt-0.5">{p.type}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                <div className="text-[9px] font-mono text-white/20">DATA_STREAM_ENCRYPTED</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: [4, 12, 4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1 bg-medical-blue/40 rounded-full"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

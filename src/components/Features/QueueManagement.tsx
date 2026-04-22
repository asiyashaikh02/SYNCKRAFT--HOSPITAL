import { motion, AnimatePresence } from "motion/react";
import { Users, UserCheck, Bell, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function QueueManagement() {
  const [queue, setQueue] = useState([
    { id: 22, name: "Sarah J.", status: "Waiting", img: "https://i.pravatar.cc/150?u=22" },
    { id: 23, name: "Michael K.", status: "Waiting", img: "https://i.pravatar.cc/150?u=23" },
    { id: 24, name: "David L.", status: "Next", img: "https://i.pravatar.cc/150?u=24" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQueue(prev => {
        const next = [...prev];
        const first = next.shift();
        if (first) next.push({ ...first, id: first.id + 3 });
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl border border-slate-800 relative z-10">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h4 className="text-white font-bold text-xl">Live Queue</h4>
                  <p className="text-slate-400 text-sm">Dr. Aris's Clinic</p>
                </div>
                <div className="px-4 py-2 bg-medical-blue/20 rounded-full border border-medical-blue/30 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-medical-blue animate-pulse" />
                  <span className="text-medical-blue text-xs font-bold uppercase tracking-wider">Live</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-6 rounded-2xl bg-medical-blue text-white flex justify-between items-center shadow-lg shadow-medical-blue/20">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                      <UserCheck size={24} />
                    </div>
                    <div>
                      <div className="text-white/60 text-xs font-bold uppercase tracking-wider">Currently Serving</div>
                      <div className="text-xl font-bold">Patient #21</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/60 text-xs font-bold uppercase tracking-wider">Room</div>
                    <div className="text-xl font-bold">104</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {queue.map((p, i) => (
                      <motion.div
                        key={p.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className={`p-4 rounded-xl border flex justify-between items-center ${
                          i === 0 ? "bg-slate-800 border-slate-700" : "bg-slate-800/50 border-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <img src={p.img} alt={p.name} className="w-10 h-10 rounded-full object-cover border-2 border-slate-700" referrerPolicy="no-referrer" />
                            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-[8px] font-bold text-slate-400">
                              #{p.id}
                            </div>
                          </div>
                          <div>
                            <div className="text-white font-semibold">{p.name}</div>
                            <div className={`text-[10px] font-bold uppercase tracking-wider ${i === 0 ? "text-teal-accent" : "text-slate-500"}`}>
                              {i === 0 ? "Up Next" : "Waiting"}
                            </div>
                          </div>
                        </div>
                        <ArrowRight size={16} className="text-slate-600" />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between items-center">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-medical-blue flex items-center justify-center text-[10px] font-bold text-white">
                    +12
                  </div>
                </div>
                <div className="text-slate-400 text-xs font-medium">15 mins avg. wait</div>
              </div>
            </div>

            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -right-12 top-1/2 -translate-y-1/2 p-4 bg-white rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 rounded-full bg-soft-green/10 text-soft-green flex items-center justify-center">
                <Bell size={20} />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Queue Update</div>
                <div className="text-[10px] text-slate-500">Your turn in 5 mins</div>
              </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Queue Intelligence</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Zero Wait-Time <br /> 
              <span className="text-medical-blue">Experience.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Transform your waiting room into a smart, digital experience. 
              Real-time token tracking and automated notifications keep patients 
              informed and relaxed.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Users />, title: "Live Tracking", desc: "Real-time queue status" },
                { icon: <Bell />, title: "Smart Alerts", desc: "WhatsApp & SMS updates" },
                { icon: <UserCheck />, title: "Token System", desc: "Digital token generation" },
                { icon: <Activity />, title: "Analytics", desc: "Wait time optimization" }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-medical-blue">{item.icon}</div>
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Activity({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

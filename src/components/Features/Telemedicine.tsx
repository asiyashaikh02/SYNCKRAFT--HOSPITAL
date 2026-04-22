import { motion } from "motion/react";
import { Video, Mic, PhoneOff, Settings, Maximize2, MessageCircle, User } from "lucide-react";

export default function Telemedicine() {
  return (
    <section className="py-24 bg-white">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Telemedicine</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Healthcare Without <br /> 
              <span className="text-medical-blue">Boundaries.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              High-definition video consultations integrated directly into your 
              workflow. Consult with patients anywhere, anytime, with built-in 
              note-taking and prescription tools.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "HD Video", desc: "Crystal clear consultation" },
                { title: "Secure", desc: "End-to-end encrypted" },
                { title: "Integrated", desc: "Notes & Rx in one view" },
                { title: "No App Needed", desc: "Works in any browser" }
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-slate-900 rounded-[2.5rem] p-4 shadow-2xl border border-slate-800 aspect-video relative overflow-hidden">
              {/* Main Video (Patient) */}
              <div className="absolute inset-0">
                <img 
                  src="https://picsum.photos/seed/patient/800/450" 
                  alt="Patient Video" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-soft-green animate-pulse" />
                  <span className="text-white text-xs font-medium">Sarah Johnson</span>
                </div>
              </div>

              {/* Doctor Video (Self) */}
              <motion.div
                drag
                dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                className="absolute top-6 right-6 w-32 md:w-48 aspect-video bg-slate-800 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl z-10 cursor-move"
              >
                <img 
                  src="https://picsum.photos/seed/doctor/400/225" 
                  alt="Doctor Video" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/40 backdrop-blur-md rounded-full">
                  <span className="text-white text-[8px] font-medium">You (Dr. Aris)</span>
                </div>
              </motion.div>

              {/* Controls */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <Mic size={18} />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <Video size={18} />
                </button>
                <button className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg shadow-red-500/40 hover:bg-red-600 transition-colors">
                  <PhoneOff size={20} />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <MessageCircle size={18} />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <Settings size={18} />
                </button>
              </div>

              {/* Top Bar */}
              <div className="absolute top-6 left-6 flex items-center gap-4">
                <div className="px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white text-[10px] font-bold uppercase tracking-wider">Rec 12:45</span>
                </div>
              </div>
            </div>

            {/* Floating UI */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="absolute -bottom-10 -right-10 p-6 bg-white rounded-3xl shadow-2xl border border-slate-100 hidden lg:block z-20 w-64"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-medical-light flex items-center justify-center text-medical-blue">
                  <User size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Patient Info</div>
                  <div className="text-[10px] text-slate-500">History: Hypertension</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-slate-100 rounded" />
                <div className="h-2 w-3/4 bg-slate-100 rounded" />
                <div className="h-2 w-1/2 bg-slate-100 rounded" />
              </div>
              <button className="w-full mt-4 py-2 bg-medical-blue text-white rounded-xl text-[10px] font-bold">
                Open Full History
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

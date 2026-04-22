import { motion } from "motion/react";
import { Globe, Layout, MousePointer2, Check, Star, Calendar } from "lucide-react";
import { useState } from "react";

export default function DoctorWebsiteBuilder() {
  const [isHovered, setIsHovered] = useState(false);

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
          <div>
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Website Builder</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Your Professional <br />
              <span className="text-medical-blue">Digital Identity.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Automatically generate a premium, SEO-optimized website for your clinic. 
              Integrated booking, patient reviews, and service listings—all synced 
              with your Synckraft OS.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { icon: <Globe size={20} />, title: "Custom Domain", desc: "YourName.com" },
                { icon: <Layout size={20} />, title: "Premium Themes", desc: "Modern designs" },
                { icon: <Star size={20} />, title: "Patient Reviews", desc: "Auto-synced" },
                { icon: <Calendar size={20} />, title: "Live Booking", desc: "Direct integration" }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-medical-blue">{item.icon}</div>
                  <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>

            <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all flex items-center gap-2 group">
              Try Website Builder
              <MousePointer2 size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Browser Frame */}
            <motion.div 
              animate={{ y: isHovered ? -10 : 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden relative z-10"
            >
              <div className="bg-slate-50 border-b border-slate-100 p-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-white rounded-md py-1 px-3 text-[10px] text-slate-400 border border-slate-100">
                  www.dr-aris-clinic.com
                </div>
              </div>
              
              <div className="aspect-[4/3] overflow-y-auto bg-slate-50 scrollbar-hide">
                {/* Website Content Preview */}
                <div className="p-6">
                  <div className="flex justify-between items-center mb-8">
                    <div className="font-display font-bold text-medical-blue text-sm">Dr. Aris</div>
                    <div className="flex gap-4 text-[8px] font-bold text-slate-400 uppercase">
                      <span>Services</span>
                      <span>About</span>
                      <span className="text-medical-blue">Book Now</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 items-center mb-8">
                    <div>
                      <h4 className="text-xl font-display font-bold text-slate-900 leading-tight mb-2">
                        Advanced Cardiac Care for You.
                      </h4>
                      <p className="text-[8px] text-slate-500 mb-4">
                        Providing world-class healthcare with a personal touch.
                      </p>
                      <div className="h-6 w-20 bg-medical-blue rounded flex items-center justify-center text-[8px] font-bold text-white">
                        Book Appointment
                      </div>
                    </div>
                    <div className="aspect-square bg-medical-light rounded-2xl overflow-hidden">
                      <img 
                        src="https://picsum.photos/seed/doctor-web/400/400" 
                        alt="Doctor" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                        <div className="w-6 h-6 rounded bg-medical-light text-medical-blue flex items-center justify-center mb-2">
                          <Check size={12} />
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded mb-1" />
                        <div className="h-1.5 w-2/3 bg-slate-50 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ 
                x: isHovered ? 20 : 0,
                y: isHovered ? -20 : 0
              }}
              className="absolute -top-6 -right-6 p-4 bg-white rounded-2xl shadow-xl border border-slate-100 z-20 w-40"
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">Live Preview</div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-soft-green animate-pulse" />
                <span className="text-[10px] font-bold text-slate-900">Online Booking Active</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded" />
            </motion.div>

            <motion.div
              animate={{ 
                x: isHovered ? -20 : 0,
                y: isHovered ? 20 : 0
              }}
              className="absolute -bottom-6 -left-6 p-4 bg-slate-900 rounded-2xl shadow-xl border border-slate-800 z-20 w-48"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-teal-accent">
                  <Star size={14} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-white">Patient Reviews</div>
                  <div className="text-[8px] text-white/50">4.9/5 (240 reviews)</div>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-1 w-full bg-white/10 rounded" />
                <div className="h-1 w-3/4 bg-white/10 rounded" />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

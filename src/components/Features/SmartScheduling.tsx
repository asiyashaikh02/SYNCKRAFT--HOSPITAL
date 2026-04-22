import { motion } from "motion/react";
import { Calendar, Clock, Users, MapPin, ChevronRight, Check } from "lucide-react";
import { useState } from "react";

export default function SmartScheduling() {
  const [selectedDoctor, setSelectedDoctor] = useState(0);
  const [selectedBranch, setSelectedBranch] = useState(0);

  const doctors = [
    { name: "Dr. Aris Aris", role: "Cardiologist", img: "https://picsum.photos/seed/doc1/100/100" },
    { name: "Dr. Sarah Chen", role: "Pediatrician", img: "https://picsum.photos/seed/doc2/100/100" },
    { name: "Dr. James Wilson", role: "Orthopedic", img: "https://picsum.photos/seed/doc3/100/100" },
  ];

  const branches = ["City Center", "West Wing", "North Plaza"];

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
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Smart Scheduling</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Multi-Doctor, <br />
              <span className="text-medical-blue">Multi-Branch Sync.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Manage complex schedules across multiple locations and doctors with ease. 
              Real-time availability sync ensures no double bookings and optimal clinic flow.
            </p>

            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-2 mb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <MapPin size={14} /> Select Branch
                </div>
                <div className="flex gap-3">
                  {branches.map((branch, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedBranch(i)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedBranch === i 
                          ? "bg-medical-blue text-white shadow-lg shadow-medical-blue/20" 
                          : "bg-white text-slate-500 border border-slate-200 hover:border-medical-blue/30"
                      }`}
                    >
                      {branch}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-2 mb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <Users size={14} /> Select Doctor
                </div>
                <div className="space-y-3">
                  {doctors.map((doc, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedDoctor(i)}
                      className={`w-full p-3 rounded-2xl flex items-center justify-between transition-all ${
                        selectedDoctor === i 
                          ? "bg-white shadow-xl border-medical-blue/20" 
                          : "bg-white/50 border-transparent hover:bg-white"
                      } border`}
                    >
                      <div className="flex items-center gap-3">
                        <img src={doc.img} alt={doc.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                        <div className="text-left">
                          <div className="text-sm font-bold text-slate-900">{doc.name}</div>
                          <div className="text-[10px] text-slate-500">{doc.role}</div>
                        </div>
                      </div>
                      {selectedDoctor === i && <div className="w-5 h-5 rounded-full bg-medical-blue text-white flex items-center justify-center"><Check size={12} /></div>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Calendar UI Mockup */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-200">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h4 className="text-xl font-display font-bold text-slate-900">Schedule</h4>
                  <p className="text-xs text-slate-500">{branches[selectedBranch]} • {doctors[selectedDoctor].name}</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400"><Calendar size={16} /></div>
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400"><Clock size={16} /></div>
                </div>
              </div>

              <div className="space-y-6">
                {["Morning", "Afternoon", "Evening"].map((session, i) => (
                  <div key={i}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">{session}</div>
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3].map(j => (
                        <motion.div
                          key={j}
                          whileHover={{ scale: 1.05 }}
                          className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${
                            i === 0 && j === 2 
                              ? "bg-medical-blue text-white border-medical-blue shadow-lg shadow-medical-blue/20" 
                              : "bg-slate-50 border-slate-100 text-slate-600 hover:border-medical-blue/30"
                          }`}
                        >
                          <div className="text-[10px] font-bold">0{i + 9}:{(j-1)*20}</div>
                          <div className="text-[8px] opacity-70">{i === 0 && j === 2 ? "Selected" : "Available"}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 py-4 bg-medical-blue text-white rounded-2xl font-bold flex items-center justify-center gap-2 group">
                Confirm Schedule
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-6 -right-6 p-4 bg-slate-900 rounded-2xl shadow-xl border border-slate-800 z-20"
            >
              <div className="text-[10px] font-bold text-white/50 uppercase mb-2">Clinic Load</div>
              <div className="flex items-end gap-1 h-8">
                {[40, 70, 50, 90, 60].map((h, i) => (
                  <div key={i} className="w-2 bg-medical-blue rounded-t-sm" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="text-[10px] font-bold text-soft-green mt-2">85% Capacity</div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

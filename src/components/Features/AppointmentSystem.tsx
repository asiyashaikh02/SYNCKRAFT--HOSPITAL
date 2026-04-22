import { motion } from "motion/react";
import { Calendar, Clock, CheckCircle2, User, Star, MapPin, Search, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function AppointmentSystem() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { icon: <User size={20} />, label: "Select Doctor", active: step >= 0 },
    { icon: <Calendar size={20} />, label: "Choose Date", active: step >= 1 },
    { icon: <Clock size={20} />, label: "Pick Slot", active: step >= 2 },
    { icon: <CheckCircle2 size={20} />, label: "Confirmed", active: step >= 3 },
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="mb-10 rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/50 group"
            >
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=500" 
                alt="Modern Healthcare" 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Smart Scheduling</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Appointment Booking <br /> 
              <span className="text-medical-blue">Redefined.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our intelligent booking system eliminates the back-and-forth. 
              Patients can book slots in seconds, while doctors maintain full 
              control over their schedule.
            </p>
            <ul className="space-y-4">
              {[
                "Real-time slot availability",
                "Multi-clinic schedule sync",
                "Automated rescheduling",
                "Instant confirmation via SMS/WhatsApp"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-medical-blue/10 flex items-center justify-center text-medical-blue">
                    <CheckCircle2 size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative group">
            <div className="bg-white rounded-[2rem] p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-200 relative z-10 overflow-hidden">
              {/* Widget Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-medical-blue/10 flex items-center justify-center">
                    <img src="https://img.icons8.com/fluency/48/hospital.png" className="w-5 h-5" alt="Synckraft Logo" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-soft-green animate-pulse" />
                      <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">Synckraft OS</span>
                    </div>
                    <div className="text-[8px] text-slate-400 font-medium">Healthcare Intelligence</div>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-slate-300">REF: #SK-2024</div>
              </div>

              <div className="flex justify-between mb-12">
                {steps.map((s, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 relative">
                    <motion.div
                      animate={{ 
                        backgroundColor: s.active ? "#0F62FE" : "#F8FAFC",
                        color: s.active ? "#FFFFFF" : "#94A3B8",
                        scale: s.active ? 1.1 : 1,
                        boxShadow: s.active ? "0 10px 15px -3px rgba(15, 98, 254, 0.3)" : "none"
                      }}
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500"
                    >
                      {s.icon}
                    </motion.div>
                    <span className={`text-[9px] font-bold uppercase tracking-wider transition-colors duration-500 ${s.active ? "text-medical-blue" : "text-slate-400"}`}>
                      {s.label}
                    </span>
                    {i < steps.length - 1 && (
                      <div className="absolute top-6 left-14 w-full h-[2px] bg-slate-100 -z-10">
                        <motion.div 
                          initial={{ width: "0%" }}
                          animate={{ width: s.active ? "100%" : "0%" }}
                          className="h-full bg-medical-blue/30"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="min-h-[280px] flex flex-col justify-center">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-6 rounded-3xl bg-slate-50/50 border border-slate-100 backdrop-blur-sm"
                >
                  {step === 0 && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Recommended Specialists</span>
                        <Search size={14} className="text-slate-300" />
                      </div>
                      <div className="relative h-20 rounded-2xl overflow-hidden border border-slate-100 group/clinic">
                        <img 
                          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400&h=200" 
                          className="w-full h-full object-cover group-hover/clinic:scale-110 transition-transform duration-700" 
                          alt="Clinic Interior"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-2 left-3">
                          <div className="text-[8px] font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
                            <MapPin size={8} />
                            Main Clinic Hub
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {[
                          { name: "Dr. Sarah Mitchell", spec: "Cardiologist", rating: "4.9", img: "https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=100&h=100", next: "Today, 02:30 PM" },
                          { name: "Dr. Michael Ross", spec: "Neurologist", rating: "4.8", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100&h=100", next: "Tomorrow, 09:00 AM" }
                        ].map((doc, i) => (
                          <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-3 rounded-2xl border transition-all ${i === 0 ? "bg-white border-medical-blue/20 shadow-sm" : "bg-white/50 border-transparent opacity-60"}`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <img src={doc.img} alt={doc.name} className="w-10 h-10 rounded-xl object-cover" referrerPolicy="no-referrer" />
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                                  <div className="w-2.5 h-2.5 bg-medical-blue rounded-full flex items-center justify-center">
                                    <CheckCircle2 size={8} className="text-white" />
                                  </div>
                                </div>
                              </div>
                              <div className="flex-1">
                                <div className="text-xs font-bold text-slate-900">{doc.name}</div>
                                <div className="text-[10px] text-slate-500">{doc.spec}</div>
                                <div className="text-[8px] text-medical-blue font-bold mt-0.5">Next: {doc.next}</div>
                              </div>
                              <div className="flex flex-col items-end gap-1">
                                <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                                  <Star size={10} className="fill-amber-400 text-amber-400" />
                                  <span className="text-[10px] font-bold text-amber-700">{doc.rating}</span>
                                </div>
                                <div className="text-[8px] text-slate-400">120+ reviews</div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                  {step === 1 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-slate-900 uppercase tracking-wider">October 2024</span>
                        <div className="flex gap-2">
                          <div className="w-5 h-5 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-50">
                            <ChevronRight size={12} className="rotate-180" />
                          </div>
                          <div className="w-5 h-5 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-50">
                            <ChevronRight size={12} />
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {["S", "M", "T", "W", "T", "F", "S"].map(d => (
                          <span key={d} className="text-[8px] font-bold text-slate-300">{d}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {[...Array(31)].map((_, i) => {
                          const day = i + 1;
                          const isSelected = day === 14;
                          const isToday = day === 10;
                          return (
                            <motion.div 
                              key={i} 
                              whileHover={{ scale: 1.1 }}
                              className={`h-8 flex items-center justify-center text-[10px] font-bold rounded-xl cursor-pointer transition-all
                                ${isSelected ? "bg-medical-blue text-white shadow-lg shadow-medical-blue/30" : 
                                  isToday ? "bg-medical-blue/10 text-medical-blue border border-medical-blue/20" : 
                                  "bg-white border border-slate-100 text-slate-600 hover:border-medical-blue/30"}`}
                            >
                              {day}
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Consultation Type</span>
                        <div className="flex gap-1 bg-white p-1 rounded-xl border border-slate-100">
                          <div className="px-3 py-1 bg-medical-blue text-white text-[9px] font-bold rounded-lg">In-Person</div>
                          <div className="px-3 py-1 text-slate-400 text-[9px] font-bold rounded-lg">Video</div>
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 block">Morning Slots</span>
                        <div className="grid grid-cols-3 gap-2">
                          {["09:00 AM", "09:30 AM", "10:00 AM"].map((t, i) => (
                            <div key={i} className="p-2 text-[10px] font-bold text-center rounded-xl bg-white border border-slate-100 text-slate-400">
                              {t}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Afternoon Slots</span>
                          <span className="text-[9px] font-bold text-soft-green bg-soft-green/10 px-2 py-0.5 rounded-full">Available</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {["02:00 PM", "02:30 PM", "03:00 PM"].map((t, i) => (
                            <motion.div 
                              key={i} 
                              whileHover={{ scale: 1.05 }}
                              className={`p-2 text-[10px] font-bold text-center rounded-xl cursor-pointer transition-all
                                ${i === 1 ? "bg-medical-blue text-white shadow-lg shadow-medical-blue/30" : "bg-white border border-slate-100 text-slate-600 hover:border-medical-blue/30"}`}
                            >
                              {t}
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="text-center py-2">
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="w-16 h-16 bg-soft-green/10 text-soft-green rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12"
                      >
                        <CheckCircle2 size={32} />
                      </motion.div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">Booking Confirmed!</h4>
                      <p className="text-xs text-slate-500 mb-6">Your appointment is scheduled with Dr. Sarah Mitchell.</p>
                      
                      <div className="bg-white rounded-2xl p-4 border border-slate-100 text-left space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Calendar size={12} className="text-medical-blue" />
                            <span className="text-[10px] font-bold text-slate-700">Oct 14, 2024</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={12} className="text-medical-blue" />
                            <span className="text-[10px] font-bold text-slate-700">02:30 PM</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-50">
                          <MapPin size={12} className="text-slate-400" />
                          <span className="text-[10px] text-slate-500">Main Surgery Wing, Room 402</span>
                        </div>
                        <div className="mt-2 rounded-xl overflow-hidden h-16 border border-slate-100 relative group/map">
                          <img 
                            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=400&h=150" 
                            className="w-full h-full object-cover opacity-60 group-hover/map:opacity-80 transition-opacity" 
                            alt="Map Location"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-medical-blue text-white p-1 rounded-lg shadow-lg">
                              <MapPin size={10} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Footer Action */}
              <div className="mt-8 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-100" />
                  ))}
                  <div className="w-6 h-6 rounded-full border-2 border-white bg-medical-blue flex items-center justify-center text-[8px] font-bold text-white">+12</div>
                </div>
                <span className="text-[10px] font-bold text-slate-400">1.2k+ Successful Bookings Today</span>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-accent/10 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-medical-blue/5 rounded-full blur-[100px] -z-10" />
            
          </div>
        </div>
      </motion.div>
    </section>
  );
}

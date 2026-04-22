import { motion } from "motion/react";
import { Smartphone, Calendar, FileText, Bell, User, Home, Search } from "lucide-react";

export default function PatientApp() {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative flex justify-center">
            {/* Phone Frame */}
            <div className="relative w-[300px] aspect-[9/19] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-[8px] border-slate-800 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20" />
              
              <div className="bg-white h-full rounded-[2.2rem] overflow-hidden flex flex-col">
                {/* App Header */}
                <div className="p-6 pb-4 flex justify-between items-center">
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Welcome back,</div>
                    <div className="text-lg font-display font-bold text-slate-900">Sarah Johnson</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Bell size={20} />
                  </div>
                </div>

                <div className="px-6 flex-1 overflow-y-auto space-y-6 pb-20">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <div className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl text-[10px] text-slate-400">Search doctors, clinics...</div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-medical-blue rounded-2xl text-white">
                      <Calendar size={20} className="mb-2" />
                      <div className="text-xs font-bold">Book Appt</div>
                    </div>
                    <div className="p-4 bg-teal-accent/10 rounded-2xl text-teal-accent">
                      <FileText size={20} className="mb-2" />
                      <div className="text-xs font-bold text-slate-900">My Reports</div>
                    </div>
                  </div>

                  {/* Upcoming */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h5 className="text-xs font-bold text-slate-900">Upcoming</h5>
                      <span className="text-[10px] text-medical-blue font-bold">See All</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-medical-light flex items-center justify-center text-medical-blue">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">Dr. Aris Aris</div>
                        <div className="text-[10px] text-slate-400">Tomorrow, 10:30 AM</div>
                      </div>
                    </div>
                  </div>

                  {/* Health Stats */}
                  <div className="p-4 rounded-2xl bg-slate-900 text-white">
                    <div className="flex justify-between items-center mb-4">
                      <div className="text-[10px] font-bold text-white/50 uppercase">Health Score</div>
                      <div className="text-xs font-bold text-soft-green">Good</div>
                    </div>
                    <div className="flex items-end gap-1 h-12">
                      {[30, 50, 40, 60, 45, 80, 55].map((h, i) => (
                        <div key={i} className="flex-1 bg-white/20 rounded-t-sm" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Nav */}
                <div className="absolute bottom-3 left-3 right-3 h-16 bg-white/80 backdrop-blur-md border-t border-slate-100 rounded-b-[2.2rem] flex items-center justify-around px-4">
                  <Home size={20} className="text-medical-blue" />
                  <Calendar size={20} className="text-slate-300" />
                  <FileText size={20} className="text-slate-300" />
                  <User size={20} className="text-slate-300" />
                </div>
              </div>
            </div>

            {/* Background Decorations */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-medical-blue/5 rounded-full blur-[100px] -z-10"
            />
          </div>

          <div>
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Patient App</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Your Health in <br /> 
              <span className="text-medical-blue">Your Pocket.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              A dedicated mobile experience for patients to manage their 
              healthcare journey. From booking to reports, everything is 
              just a tap away.
            </p>
            <div className="space-y-6">
              {[
                { icon: <Calendar />, title: "Easy Booking", desc: "Book and manage appointments on the go" },
                { icon: <FileText />, title: "Digital Records", desc: "Access prescriptions and reports anytime" },
                { icon: <Bell />, title: "Smart Alerts", desc: "Never miss an appointment or a pill" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-medical-blue shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 flex gap-4">
              <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all">
                <Smartphone size={20} />
                App Store
              </button>
              <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all">
                <Smartphone size={20} />
                Play Store
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

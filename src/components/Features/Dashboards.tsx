import { motion } from "motion/react";
import { LayoutDashboard, Users, Calendar, TrendingUp, DollarSign, Clock, ArrowUpRight, Activity } from "lucide-react";

export default function Dashboards() {
  return (
    <section className="py-24 bg-white">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Powerful Dashboards</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Data-Driven <span className="text-medical-blue">Healthcare.</span>
          </h3>
          <p className="text-lg text-slate-600">
            Tailored experiences for doctors and administrators. 
            Monitor clinic performance and patient care in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Doctor Dashboard */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-3">
                <LayoutDashboard className="text-medical-blue" />
                Doctor Dashboard
              </h4>
              <span className="px-3 py-1 bg-medical-light text-medical-blue text-[10px] font-bold rounded-full uppercase tracking-wider">Clinical View</span>
            </div>
            
            <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100 shadow-xl">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-medical-light text-medical-blue rounded-lg">
                      <Calendar size={16} />
                    </div>
                    <span className="text-[10px] font-bold text-soft-green flex items-center gap-1">
                      <ArrowUpRight size={10} /> +12%
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">24</div>
                  <div className="text-xs text-slate-500 font-medium">Today's Appointments</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-teal-accent/10 text-teal-accent rounded-lg">
                      <Clock size={16} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">Avg 15m</span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">8</div>
                  <div className="text-xs text-slate-500 font-medium">Patients in Queue</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="flex justify-between items-center mb-4">
                  <h5 className="text-sm font-bold text-slate-900">Next Patients</h5>
                  <button className="text-[10px] font-bold text-medical-blue">View Schedule</button>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Sarah Johnson", time: "10:30 AM", type: "Follow-up" },
                    { name: "Michael Chen", time: "11:00 AM", type: "Consultation" },
                    { name: "Emma Wilson", time: "11:30 AM", type: "Check-up" },
                  ].map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-xl transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100" />
                        <div>
                          <div className="text-xs font-bold text-slate-900">{p.name}</div>
                          <div className="text-[10px] text-slate-500">{p.type}</div>
                        </div>
                      </div>
                      <div className="text-xs font-bold text-medical-blue">{p.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Admin Dashboard */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-3">
                <TrendingUp className="text-teal-accent" />
                Admin Dashboard
              </h4>
              <span className="px-3 py-1 bg-teal-accent/10 text-teal-accent text-[10px] font-bold rounded-full uppercase tracking-wider">Business View</span>
            </div>

            <div className="bg-slate-900 rounded-[2rem] p-6 border border-slate-800 shadow-xl">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-medical-blue/20 text-medical-blue rounded-lg">
                      <DollarSign size={16} />
                    </div>
                    <span className="text-[10px] font-bold text-soft-green flex items-center gap-1">
                      <ArrowUpRight size={10} /> +8%
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white">$12,450</div>
                  <div className="text-xs text-slate-400 font-medium">Monthly Revenue</div>
                </div>
                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-teal-accent/20 text-teal-accent rounded-lg">
                      <Users size={16} />
                    </div>
                    <span className="text-[10px] font-bold text-soft-green flex items-center gap-1">
                      <ArrowUpRight size={10} /> +15%
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white">1,240</div>
                  <div className="text-xs text-slate-400 font-medium">Total Patients</div>
                </div>
              </div>

              <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-sm p-4">
                <div className="flex justify-between items-center mb-4">
                  <h5 className="text-sm font-bold text-white">Growth Analytics</h5>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-medical-blue" />
                    <div className="w-2 h-2 rounded-full bg-teal-accent" />
                  </div>
                </div>
                <div className="h-32 flex items-end gap-2 px-2">
                  {[40, 60, 45, 70, 55, 90, 65, 80].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ delay: i * 0.1, duration: 1 }}
                      className={`flex-1 rounded-t-md ${i % 2 === 0 ? "bg-medical-blue" : "bg-teal-accent"}`}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 px-2">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                    <span key={i} className="text-[8px] font-bold text-slate-500">{d}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

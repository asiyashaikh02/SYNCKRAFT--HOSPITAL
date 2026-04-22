import { motion } from "motion/react";
import { User, FileText, History, Plus, Search, Filter } from "lucide-react";

export default function PatientCRM() {
  return (
    <section className="py-24 bg-slate-50">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Patient CRM</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            360° View of Your <span className="text-medical-blue">Patients.</span>
          </h3>
          <p className="text-lg text-slate-600">
            Access medical history, prescriptions, and reports in one unified dashboard. 
            Personalized care starts with better data.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar / List */}
          <div className="lg:col-span-1 bg-white rounded-3xl p-6 shadow-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search patients..." 
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/20"
                />
              </div>
              <button className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-600">
                <Filter size={18} />
              </button>
            </div>

            <div className="space-y-2">
              {[
                { name: "Sarah Johnson", id: "P-1024", last: "2 days ago" },
                { name: "Michael Chen", id: "P-1025", last: "1 week ago" },
                { name: "Emma Wilson", id: "P-1026", last: "Yesterday" },
                { name: "Robert Davis", id: "P-1027", last: "3 days ago" },
              ].map((p, i) => (
                <motion.div 
                  whileHover={{ x: 5 }}
                  key={i} 
                  className={`p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all ${i === 0 ? "bg-medical-blue text-white shadow-lg shadow-medical-blue/20" : "hover:bg-slate-50"}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${i === 0 ? "bg-white/20" : "bg-slate-100 text-slate-600"}`}>
                    {p.name[0]}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="font-bold truncate">{p.name}</div>
                    <div className={`text-[10px] font-medium uppercase tracking-wider ${i === 0 ? "text-white/70" : "text-slate-400"}`}>
                      {p.id} • {p.last}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Main Profile View */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-3xl bg-medical-light flex items-center justify-center text-medical-blue">
                    <User size={40} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-display font-bold text-slate-900">Sarah Johnson</h4>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-slate-500">Female, 28 years</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span className="text-sm text-slate-500">O+ Positive</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold flex items-center gap-2">
                    <Plus size={16} />
                    New Record
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { label: "Blood Pressure", value: "120/80", status: "Normal", color: "text-soft-green" },
                  { label: "Heart Rate", value: "72 bpm", status: "Steady", color: "text-soft-green" },
                  { label: "Temperature", value: "98.6 °F", status: "Normal", color: "text-soft-green" },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</div>
                    <div className="text-xl font-bold text-slate-900">{stat.value}</div>
                    <div className={`text-[10px] font-bold uppercase mt-1 ${stat.color}`}>{stat.status}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200"
              >
                <div className="flex items-center justify-between mb-6">
                  <h5 className="font-bold text-slate-900 flex items-center gap-2">
                    <History size={18} className="text-medical-blue" />
                    Recent History
                  </h5>
                  <button className="text-xs font-bold text-medical-blue">View All</button>
                </div>
                <div className="space-y-4">
                  {[
                    { date: "Oct 12, 2023", title: "General Checkup", type: "Consultation" },
                    { date: "Sep 28, 2023", title: "Blood Test Results", type: "Lab Report" },
                    { date: "Aug 15, 2023", title: "Dental Scaling", type: "Procedure" },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-px bg-slate-100 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-medical-blue" />
                      </div>
                      <div className="pb-4">
                        <div className="text-xs font-bold text-slate-400 mb-1">{item.date}</div>
                        <div className="font-bold text-slate-900 text-sm">{item.title}</div>
                        <div className="text-[10px] text-slate-500">{item.type}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200"
              >
                <div className="flex items-center justify-between mb-6">
                  <h5 className="font-bold text-slate-900 flex items-center gap-2">
                    <FileText size={18} className="text-medical-blue" />
                    Prescriptions
                  </h5>
                  <button className="text-xs font-bold text-medical-blue">View All</button>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Amoxicillin 500mg", dosage: "1-0-1", days: "5 Days" },
                    { name: "Paracetamol 650mg", dosage: "1-1-1", days: "3 Days" },
                    { name: "Vitamin C", dosage: "0-1-0", days: "30 Days" },
                  ].map((med, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{med.name}</div>
                        <div className="text-[10px] text-slate-500">{med.dosage} • {med.days}</div>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-slate-400">
                        <FileText size={14} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

import { motion } from "motion/react";
import { FileText, Download, Eye, Search, Filter, CheckCircle2 } from "lucide-react";

export default function ReportsSystem() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-200">
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-xl font-display font-bold text-slate-900">Patient Portal</h4>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Search size={14} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Filter size={14} />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { title: "Complete Blood Count", date: "Oct 12, 2023", status: "Ready", size: "1.2 MB" },
                  { title: "Lipid Profile", date: "Oct 12, 2023", status: "Ready", size: "0.8 MB" },
                  { title: "Chest X-Ray", date: "Sep 28, 2023", status: "Ready", size: "4.5 MB" },
                  { title: "ECG Report", date: "Aug 15, 2023", status: "Ready", size: "1.1 MB" },
                ].map((report, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    key={i}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center group hover:bg-white hover:shadow-xl hover:border-medical-blue/20 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-medical-light text-medical-blue flex items-center justify-center">
                        <FileText size={24} />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{report.title}</div>
                        <div className="text-[10px] text-slate-500 font-medium">{report.date} • {report.size}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="px-2 py-1 bg-soft-green/10 text-soft-green text-[10px] font-bold rounded-full mr-2">
                        {report.status}
                      </div>
                      <button className="p-2 text-slate-400 hover:text-medical-blue transition-colors">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-medical-blue transition-colors">
                        <Download size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-medical-blue text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold">All reports verified</div>
                    <div className="text-[10px] text-white/70">Last updated 2 hours ago</div>
                  </div>
                </div>
                <button className="px-4 py-2 bg-white text-medical-blue rounded-xl text-[10px] font-bold">
                  Download All
                </button>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Reports & Portal</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Instant Access to <br /> 
              <span className="text-medical-blue">Medical Reports.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Empower your patients with a secure portal to view and download 
              their medical reports instantly. No more physical copies or 
              waiting for emails.
            </p>
            <div className="space-y-6">
              {[
                { title: "Automated Upload", desc: "Reports are automatically synced from the lab system" },
                { title: "Secure Storage", desc: "HIPAA compliant encrypted cloud storage" },
                { title: "Instant Notifications", desc: "Patients get notified as soon as reports are ready" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-medical-blue shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

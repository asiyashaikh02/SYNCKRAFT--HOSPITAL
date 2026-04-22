import { motion } from "motion/react";
import { PenTool, Smartphone, Download, Share2, CheckCircle } from "lucide-react";

export default function DigitalPrescription() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="bg-white rounded-[2rem] p-8 shadow-2xl border border-slate-200 relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-medical-blue rounded-xl flex items-center justify-center text-white">
                    <PenTool size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Dr. Aris Aris</h4>
                    <p className="text-xs text-slate-500">Cardiologist • Reg. #12345</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-slate-400 uppercase">Date</div>
                  <div className="text-sm font-bold text-slate-900">Oct 15, 2023</div>
                </div>
              </div>

              <div className="space-y-6 mb-8">
                <div className="pb-4 border-b border-slate-100">
                  <div className="text-[10px] font-bold text-medical-blue uppercase tracking-wider mb-2">Patient Details</div>
                  <div className="flex justify-between">
                    <span className="text-sm font-bold text-slate-900">Sarah Johnson</span>
                    <span className="text-sm text-slate-500">28Y / Female</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-[10px] font-bold text-medical-blue uppercase tracking-wider">Rx Medications</div>
                  {[
                    { name: "Amoxicillin 500mg", dosage: "1 Tab - 0 - 1 Tab", duration: "5 Days", instruction: "After Food" },
                    { name: "Paracetamol 650mg", dosage: "1 Tab - 1 Tab - 1 Tab", duration: "3 Days", instruction: "When Fever" },
                  ].map((med, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2, duration: 0.5 }}
                      key={i} 
                      className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover-glow cursor-default"
                    >
                      <div className="flex justify-between mb-1">
                        <span className="font-bold text-slate-900">{med.name}</span>
                        <span className="text-xs font-bold text-medical-blue">{med.duration}</span>
                      </div>
                      <div className="text-xs text-slate-500">{med.dosage} • {med.instruction}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Digital Signature</div>
                  <motion.div
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    className="w-32 h-12 border-b border-slate-200 flex items-center justify-center italic font-serif text-slate-400"
                  >
                    Dr. Aris
                  </motion.div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-slate-100 rounded-lg text-slate-600"><Download size={18} /></button>
                  <button className="p-2 bg-slate-100 rounded-lg text-slate-600"><Share2 size={18} /></button>
                </div>
              </div>
            </div>

            {/* Mobile View Overlay */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="absolute -bottom-12 -right-12 w-48 bg-slate-900 rounded-3xl p-4 shadow-2xl border-4 border-slate-800 hidden md:block z-20"
            >
              <div className="flex items-center gap-2 mb-4">
                <Smartphone size={16} className="text-white/50" />
                <div className="h-1 w-8 bg-white/20 rounded-full" />
              </div>
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-soft-green/20 text-soft-green flex items-center justify-center mx-auto">
                  <CheckCircle size={20} />
                </div>
                <div className="text-center">
                  <div className="text-[10px] font-bold text-white">Prescription Received</div>
                  <div className="text-[8px] text-white/50">Tap to view details</div>
                </div>
                <div className="h-8 bg-medical-blue rounded-lg" />
              </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Digital Care</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Paperless <br /> 
              <span className="text-medical-blue">Prescriptions.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Say goodbye to illegible handwriting. Generate professional, 
              digital prescriptions in seconds and share them instantly with 
              patients via their mobile app or WhatsApp.
            </p>
            <div className="space-y-4">
              {[
                "Smart drug database with dosage suggestions",
                "Instant digital signatures",
                "One-click sharing with pharmacies",
                "Historical prescription tracking"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-medical-blue/10 flex items-center justify-center text-medical-blue">
                    <CheckCircle size={14} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

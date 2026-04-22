import { motion } from "motion/react";
import { DollarSign, FileText, CreditCard, ArrowUpRight, CheckCircle2, Download } from "lucide-react";

export default function BillingSystem() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-200">
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-xl font-display font-bold text-slate-900">Billing Center</h4>
                <div className="px-3 py-1 bg-soft-green/10 text-soft-green text-[10px] font-bold rounded-full uppercase">Live Sync</div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Total Revenue</div>
                  <div className="text-2xl font-bold text-slate-900">$4,250.00</div>
                  <div className="text-[10px] font-bold text-soft-green flex items-center gap-1 mt-1">
                    <ArrowUpRight size={10} /> +12.5%
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Pending</div>
                  <div className="text-2xl font-bold text-slate-900">$840.00</div>
                  <div className="text-[10px] font-bold text-red-400 mt-1">3 Invoices</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Recent Invoices</div>
                {[
                  { id: "INV-2024-001", patient: "Sarah Johnson", amount: "$120.00", status: "Paid" },
                  { id: "INV-2024-002", patient: "Michael Chen", amount: "$450.00", status: "Pending" },
                  { id: "INV-2024-003", patient: "Emma Wilson", amount: "$85.00", status: "Paid" },
                ].map((inv, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    key={i}
                    className="p-4 rounded-2xl bg-white border border-slate-100 flex justify-between items-center hover-glow transition-all cursor-default"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${inv.status === "Paid" ? "bg-soft-green/10 text-soft-green" : "bg-yellow-400/10 text-yellow-600"}`}>
                        <FileText size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{inv.patient}</div>
                        <div className="text-[10px] text-slate-500">{inv.id}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-slate-900">{inv.amount}</div>
                      <div className={`text-[10px] font-bold uppercase ${inv.status === "Paid" ? "text-soft-green" : "text-yellow-600"}`}>{inv.status}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <button className="w-full mt-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                <CreditCard size={18} />
                Generate New Invoice
              </button>
            </div>

            {/* Floating Invoice Preview */}
            <motion.div
              animate={{ x: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -top-10 -right-10 p-6 bg-white rounded-3xl shadow-2xl border border-slate-100 hidden lg:block z-20 w-64"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-8 h-8 bg-medical-blue rounded-lg flex items-center justify-center text-white">
                  <DollarSign size={16} />
                </div>
                <button className="text-slate-400"><Download size={16} /></button>
              </div>
              <div className="space-y-3">
                <div className="h-2 w-full bg-slate-100 rounded" />
                <div className="h-2 w-3/4 bg-slate-100 rounded" />
                <div className="h-4 w-1/2 bg-medical-light rounded mt-4" />
                <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                  <div className="text-[10px] font-bold text-slate-900">Total Amount</div>
                  <div className="text-sm font-bold text-medical-blue">$120.00</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Billing & Payments</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Streamlined <br />
              <span className="text-medical-blue">Financial Operations.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Automate your clinic's billing cycle. From instant digital invoices 
              to integrated payment tracking and financial analytics—manage 
              everything in one place.
            </p>
            <div className="space-y-4">
              {[
                "Instant digital invoice generation",
                "Integrated online payment gateways",
                "Automated payment reminders",
                "Detailed financial growth analytics"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-medical-blue/10 flex items-center justify-center text-medical-blue">
                    <CheckCircle2 size={14} />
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

import { motion } from "motion/react";
import { MessageSquare, Bell, Check, Send } from "lucide-react";

export default function WhatsAppAutomation() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Automation</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              WhatsApp <span className="text-medical-blue">Integrated.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Keep your patients engaged with automated WhatsApp notifications. 
              From appointment reminders to report delivery, everything happens 
              on the platform they use most.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Appointment Reminders", desc: "Reduce no-shows with timely alerts" },
                { title: "Report Delivery", desc: "Send PDF reports directly to WhatsApp" },
                { title: "Follow-up Messages", desc: "Automated post-consultation care" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-medical-light flex items-center justify-center text-medical-blue shrink-0">
                    <Check size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-[#E5DDD5] rounded-[3rem] p-4 shadow-2xl border-[12px] border-slate-900 w-full max-w-[400px] mx-auto overflow-hidden aspect-[9/19] relative">
              {/* WhatsApp UI */}
              <div className="bg-[#075E54] p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div>
                  <div className="text-white font-bold text-sm">Synckraft Health</div>
                  <div className="text-white/70 text-[10px]">Online</div>
                </div>
              </div>

              <div className="p-4 space-y-4 h-full overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm max-w-[80%] relative"
                >
                  <div className="text-xs text-slate-800">
                    Hello Sarah! Your appointment with Dr. Aris is confirmed for tomorrow at 10:30 AM.
                  </div>
                  <div className="text-[8px] text-slate-400 text-right mt-1">09:41 AM</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.5 }}
                  className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm max-w-[80%] relative"
                >
                  <div className="text-xs text-slate-800 font-bold mb-1">Appointment Details:</div>
                  <div className="text-[10px] text-slate-600">
                    📍 Clinic: City Health Center<br/>
                    🕒 Time: 10:30 AM<br/>
                    🗓️ Date: Oct 15, 2023
                  </div>
                  <div className="text-[8px] text-slate-400 text-right mt-1">09:41 AM</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 2.5 }}
                  className="bg-[#DCF8C6] p-3 rounded-xl rounded-tr-none shadow-sm max-w-[80%] ml-auto relative"
                >
                  <div className="text-xs text-slate-800">
                    Thank you! I'll be there.
                  </div>
                  <div className="text-[8px] text-slate-400 text-right mt-1 flex items-center justify-end gap-1">
                    09:42 AM <Check size={10} className="text-blue-500" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 3.5 }}
                  className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm max-w-[80%] relative border-l-4 border-medical-blue"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center text-red-500">
                      <FileText size={16} />
                    </div>
                    <div className="text-[10px] font-bold text-slate-800">Medical_Report.pdf</div>
                  </div>
                  <button className="w-full py-1.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">
                    Download Report
                  </button>
                </motion.div>

                {/* Typing Indicator Simulation */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: [0, 1, 0] }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: 0.2, 
                    duration: 0.8, 
                    repeat: 0,
                    times: [0, 0.5, 1]
                  }}
                  className="bg-white/50 p-2 rounded-full w-12 flex justify-center gap-1"
                >
                  <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" />
                  <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </motion.div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 bg-[#F0F0F0] flex items-center gap-2">
                <div className="flex-1 bg-white rounded-full px-4 py-2 text-[10px] text-slate-400">Type a message...</div>
                <div className="w-10 h-10 rounded-full bg-[#075E54] flex items-center justify-center text-white">
                  <Send size={18} />
                </div>
              </div>
            </div>

            {/* Floating Icons */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 -right-8 w-20 h-20 bg-medical-blue rounded-3xl flex items-center justify-center text-white shadow-2xl z-20"
            >
              <MessageSquare size={32} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FileText({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  );
}

import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, MessageSquare, Bell, UserPlus, Calendar } from "lucide-react";

export default function AutomationEngine() {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">Automation Engine</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Intelligent <span className="text-medical-blue">Follow-Up System.</span>
          </h3>
          <p className="text-lg text-slate-600">
            Never lose track of a patient. Our automation engine handles follow-ups, 
            reminders, and care instructions automatically based on clinical triggers.
          </p>
        </div>

        <div className="relative">
          {/* Automation Flow Visualization */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
            
            {/* Step 1: Patient Visit */}
            <div className="w-full lg:w-64">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 text-center relative"
              >
                <div className="w-12 h-12 bg-medical-light text-medical-blue rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <UserPlus size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Patient Visit</h4>
                <p className="text-xs text-slate-500">Consultation completed & record updated.</p>
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:block text-slate-300">
                  <ArrowRight size={24} />
                </div>
              </motion.div>
            </div>

            {/* Connector Line (Mobile) */}
            <div className="lg:hidden text-slate-300">
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <ArrowRight size={24} className="rotate-90" />
              </motion.div>
            </div>

            {/* Step 2: Auto Trigger */}
            <div className="w-full lg:w-64">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-800 text-center relative"
              >
                <div className="w-12 h-12 bg-medical-blue text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Bell size={24} />
                </div>
                <h4 className="font-bold text-white mb-2">Auto Trigger</h4>
                <p className="text-xs text-slate-400">System schedules follow-up after 3 days.</p>
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:block text-slate-700">
                  <ArrowRight size={24} />
                </div>
              </motion.div>
            </div>

            {/* Connector Line (Mobile) */}
            <div className="lg:hidden text-slate-300">
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <ArrowRight size={24} className="rotate-90" />
              </motion.div>
            </div>

            {/* Step 3: WhatsApp Reminder */}
            <div className="w-full lg:w-64">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 text-center relative"
              >
                <div className="w-12 h-12 bg-soft-green/10 text-soft-green rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MessageSquare size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">WhatsApp Alert</h4>
                <p className="text-xs text-slate-500">"Hi Sarah, how are you feeling today?"</p>
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:block text-slate-300">
                  <ArrowRight size={24} />
                </div>
              </motion.div>
            </div>

            {/* Connector Line (Mobile) */}
            <div className="lg:hidden text-slate-300">
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <ArrowRight size={24} className="rotate-90" />
              </motion.div>
            </div>

            {/* Step 4: Re-booking */}
            <div className="w-full lg:w-64">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-medical-blue p-6 rounded-3xl shadow-xl border border-medical-blue text-center"
              >
                <div className="w-12 h-12 bg-white/20 text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Calendar size={24} />
                </div>
                <h4 className="font-bold text-white mb-2">Re-booking</h4>
                <p className="text-xs text-white/70">Patient books next visit via link.</p>
              </motion.div>
            </div>

          </div>

          {/* Background Path (Desktop) */}
          <svg className="absolute top-1/2 left-0 w-full h-24 -translate-y-1/2 -z-10 hidden lg:block opacity-10">
            <path 
              d="M 50 50 Q 300 100 600 50 T 1150 50" 
              fill="none" 
              stroke="#0F62FE" 
              strokeWidth="4" 
              strokeDasharray="12 12"
            />
          </svg>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            { title: "Treatment Reminders", desc: "Automated alerts for medicine schedules and dosage instructions." },
            { title: "Visit Follow-ups", desc: "Check-in messages sent automatically after a set number of days." },
            { title: "Birthday/Health Tips", desc: "Keep patients engaged with personalized health content." }
          ].map((item, i) => (
            <div key={i} className="p-8 bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all">
              <div className="w-10 h-10 rounded-full bg-medical-light text-medical-blue flex items-center justify-center mb-4">
                <CheckCircle2 size={20} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

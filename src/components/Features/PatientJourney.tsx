import { motion } from "motion/react";
import { Calendar, UserCheck, MessageSquare, ClipboardCheck, ChevronRight } from "lucide-react";

export default function PatientJourney() {
  const steps = [
    {
      icon: <Calendar size={32} />,
      title: "Smart Booking",
      desc: "Patient selects a slot on the clinic website or mobile app.",
      color: "bg-medical-blue",
      img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      icon: <UserCheck size={32} />,
      title: "Digital Check-in",
      desc: "Patient arrives and checks in via QR code or front desk.",
      color: "bg-teal-accent",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      icon: <ClipboardCheck size={32} />,
      title: "Smart Consult",
      desc: "Doctor records history and generates digital prescription.",
      color: "bg-medical-blue",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      icon: <MessageSquare size={32} />,
      title: "Auto Follow-up",
      desc: "System sends automated reminders and care instructions.",
      color: "bg-soft-green",
      img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400&h=250"
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-medical-blue uppercase tracking-widest mb-4">See How It Works</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            The Seamless <span className="text-medical-blue">Patient Journey.</span>
          </h3>
          <p className="text-lg text-slate-600">
            Experience the complete digital flow of Synckraft Healthcare OS. 
            From the first click to post-care follow-up.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 hidden lg:block -z-10" />

          <div className="grid lg:grid-cols-4 gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-8 group">
                    <div className={`w-20 h-20 rounded-3xl ${step.color} text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                      {step.icon}
                    </div>
                    <div className="absolute top-4 -right-12 w-32 h-20 rounded-2xl overflow-hidden border border-slate-100 shadow-lg opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500 z-20">
                      <img src={step.img} alt={step.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <h4 className="text-xl font-display font-bold text-slate-900 mb-4">{step.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                </div>

                {i < steps.length - 1 && (
                  <div className="absolute top-10 -right-6 hidden lg:block text-slate-200">
                    <ChevronRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-medical-blue text-white rounded-full text-lg font-bold hover:bg-medical-dark transition-all shadow-2xl shadow-medical-blue/20"
          >
            Start Your Transformation
          </motion.button>
        </div>
      </div>
    </section>
  );
}

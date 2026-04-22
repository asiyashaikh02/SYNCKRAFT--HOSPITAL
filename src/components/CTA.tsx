import { motion } from "motion/react";
import { ChevronRight, Zap } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-medical-blue -z-10" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,234,0.2),transparent_70%)] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-semibold mb-8 backdrop-blur-md border border-white/20">
            <Zap size={16} className="text-teal-accent" />
            <span>Ready to transform your clinic?</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
            Transform Your Clinic Into a <br />
            <span className="text-teal-accent">Smart Digital System.</span>
          </h2>
          
          <p className="text-xl text-white/80 mb-12 leading-relaxed">
            Join 500+ healthcare businesses that trust Synckraft to power their 
            daily operations and provide superior patient care.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-medical-blue rounded-full text-lg font-bold hover:bg-teal-accent hover:text-medical-dark transition-all shadow-2xl flex items-center justify-center gap-2 group">
              Book a Free Demo
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-transparent text-white border border-white/30 rounded-full text-lg font-bold hover:bg-white/10 transition-all">
              View Pricing
            </button>
          </div>
          
          <div className="mt-12 text-white/50 text-sm font-medium">
            No credit card required • 14-day free trial • Cancel anytime
          </div>
        </motion.div>
      </div>
    </section>
  );
}

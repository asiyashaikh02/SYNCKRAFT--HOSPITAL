import { motion } from "motion/react";
import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: -20, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-medical-blue/30"
            >
              <Activity size={24} />
            </motion.div>
            <span className="text-2xl font-display font-bold tracking-tight text-slate-900">
              Synckraft
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Features", "Solutions", "Pricing", "About"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-600 hover:text-medical-blue transition-colors"
              >
                {item}
              </a>
            ))}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-medical-blue text-white rounded-full text-sm font-semibold hover:bg-medical-dark transition-all shadow-md hover:shadow-lg"
            >
              Book Demo
            </motion.button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-200 p-4 space-y-4"
        >
          {["Features", "Solutions", "Pricing", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block text-base font-medium text-slate-600 px-4 py-2"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="w-full px-6 py-3 bg-medical-blue text-white rounded-xl text-base font-semibold">
            Book Demo
          </button>
        </motion.div>
      )}
    </nav>
  );
}

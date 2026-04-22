import { Activity, Twitter, Linkedin, Github, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-medical-blue rounded-lg flex items-center justify-center text-white">
                <Activity size={20} />
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-slate-900">
                Synckraft
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-8">
              The complete digital operating system for modern healthcare businesses. 
              Empowering clinics and hospitals with smart technology.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-medical-blue hover:border-medical-blue transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Product</h5>
            <ul className="space-y-4">
              {["Features", "Solutions", "Pricing", "Updates", "Beta"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-500 hover:text-medical-blue transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Company</h5>
            <ul className="space-y-4">
              {["About", "Careers", "Blog", "Press", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-500 hover:text-medical-blue transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Contact</h5>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Mail size={16} className="text-medical-blue" />
                hello@synckraft.com
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Phone size={16} className="text-medical-blue" />
                +1 (555) 000-0000
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            © 2023 Synckraft Healthcare OS. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600">Terms of Service</a>
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

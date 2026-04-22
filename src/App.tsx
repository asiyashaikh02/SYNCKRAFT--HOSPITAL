import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AppointmentSystem from "./components/Features/AppointmentSystem";
import QueueManagement from "./components/Features/QueueManagement";
import PatientCRM from "./components/Features/PatientCRM";
import WhatsAppAutomation from "./components/Features/WhatsAppAutomation";
import DigitalPrescription from "./components/Features/DigitalPrescription";
import Telemedicine from "./components/Features/Telemedicine";
import ReportsSystem from "./components/Features/ReportsSystem";
import Dashboards from "./components/Features/Dashboards";
import PatientApp from "./components/Features/PatientApp";
import DoctorWebsiteBuilder from "./components/Features/DoctorWebsiteBuilder";
import AutomationEngine from "./components/Features/AutomationEngine";
import SmartScheduling from "./components/Features/SmartScheduling";
import BillingSystem from "./components/Features/BillingSystem";
import PatientJourney from "./components/Features/PatientJourney";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen font-sans selection:bg-medical-blue selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-medical-blue z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <PatientJourney />
        <AppointmentSystem />
        <SmartScheduling />
        <QueueManagement />
        <PatientCRM />
        <AutomationEngine />
        <WhatsAppAutomation />
        <DigitalPrescription />
        <Telemedicine />
        <DoctorWebsiteBuilder />
        <ReportsSystem />
        <BillingSystem />
        <Dashboards />
        <PatientApp />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

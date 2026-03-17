/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion } from "motion/react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { 
  Menu, 
  X, 
  Phone, 
  Hammer, 
  Home, 
  Search, 
  RefreshCw, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  Award, 
  CreditCard, 
  Shield, 
  ArrowRight,
  MapPin,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Wrench,
  HardHat,
  ClipboardCheck,
  ArrowUpRight
} from "lucide-react";
import React, { useState } from "react";

// --- Components ---

const QuoteModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [aiTip, setAiTip] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      details: formData.get("details"),
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        setAiTip(result.aiTip);
      }
    } catch (error) {
      console.error("Error submitting quote:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm" 
            onClick={onClose}
          ></motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
          >
            <div className="bg-primary p-6 md:p-8 text-white relative shrink-0">
              <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-2xl md:text-3xl font-black mb-2">
                {isSuccess ? "Hvala Vam!" : "Zatražite Besplatnu Ponudu"}
              </h3>
              <p className="text-white/90 text-sm md:text-base">
                {isSuccess 
                  ? "Vaš zahtev je uspešno primljen. Naš tim će vas kontaktirati uskoro." 
                  : "Molimo vas da popunite svoje podatke, a mi ćemo vam dostaviti procenu u najkraćem mogućem roku."}
              </p>
            </div>
            
            {isSuccess ? (
              <div className="p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                {aiTip && (
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-left">
                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">Savet našeg stručnjaka:</p>
                    <p className="text-sm italic text-slate-700 dark:text-slate-300">"{aiTip}"</p>
                  </div>
                )}
                <button 
                  onClick={onClose}
                  className="w-full bg-charcoal text-white font-bold py-4 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  Zatvori
                </button>
              </div>
            ) : (
              <form className="p-6 md:p-8 space-y-4 md:space-y-5 overflow-y-auto" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                  <div>
                    <label className="block text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">Ime</label>
                    <input name="firstName" type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" placeholder="Petar" />
                  </div>
                  <div>
                    <label className="block text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">Prezime</label>
                    <input name="lastName" type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" placeholder="Petrović" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">Email Adresa</label>
                  <input name="email" type="email" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" placeholder="petar@primer.com" />
                </div>
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">Broj Telefona</label>
                  <input name="phone" type="tel" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" placeholder="060 1675078" />
                </div>
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">Napomene / Detalji Projekta</label>
                  <textarea name="details" rows={3} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none" placeholder="Recite nam nešto o vašim potrebama za krovom..."></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 md:py-4 rounded-lg transition-colors mt-2 text-sm md:text-base shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Slanje..." : "Pošalji Zahtev"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }, 100);
      return;
    }

    const target = document.getElementById(targetId);
    if (target) {
      const headerOffset = 80; // approximate navbar height
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal border-b border-white/10 px-3 md:px-6 py-3 md:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1.5 md:gap-2 shrink-0">
          <div className="p-1.5 md:p-2 bg-primary rounded-lg text-white">
            <Home className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <span className="text-white text-base sm:text-lg md:text-2xl font-black tracking-tighter uppercase">RoofsOnly</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <a className="text-white/80 hover:text-white text-sm font-semibold transition-colors" href="#services" onClick={(e) => handleScroll(e, 'services')}>Usluge</a>
          <a className="text-white/80 hover:text-white text-sm font-semibold transition-colors" href="#about" onClick={(e) => handleScroll(e, 'about')}>O Nama</a>
          <a className="text-white/80 hover:text-white text-sm font-semibold transition-colors" href="#why-us" onClick={(e) => handleScroll(e, 'why-us')}>Zašto Mi</a>
          <Link className="text-white/80 hover:text-white text-sm font-semibold transition-colors" to="/projects" onClick={() => setIsOpen(false)}>Projekti</Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <a className="hidden lg:flex items-center gap-2 text-white font-bold whitespace-nowrap" href="tel:+381601675078">
            <Phone className="w-5 h-5 text-primary" />
            060 1675078
          </a>
          <button onClick={onOpenQuoteModal} className="hidden sm:block bg-primary hover:bg-primary/90 text-white px-3 md:px-6 py-1.5 md:py-2.5 rounded-lg font-bold text-xs md:text-sm transition-all shadow-lg shadow-primary/20 whitespace-nowrap">
            Zatražite Ponudu
          </button>
          <button className="text-white p-1.5 md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-charcoal border-b border-white/10 p-4 flex flex-col gap-2 shadow-2xl"
        >
          <a className="text-white/80 hover:text-white font-semibold py-3 border-b border-white/5" href="#services" onClick={(e) => handleScroll(e, 'services')}>Usluge</a>
          <a className="text-white/80 hover:text-white font-semibold py-3 border-b border-white/5" href="#about" onClick={(e) => handleScroll(e, 'about')}>O Nama</a>
          <a className="text-white/80 hover:text-white font-semibold py-3 border-b border-white/5" href="#why-us" onClick={(e) => handleScroll(e, 'why-us')}>Zašto Mi</a>
          <Link className="text-white/80 hover:text-white font-semibold py-3 border-b border-white/5 block" to="/projects" onClick={() => setIsOpen(false)}>Projekti</Link>
          <a className="flex items-center gap-2 text-primary font-bold py-3" href="tel:+381601675078">
            <Phone className="w-5 h-5" />
            060 1675078
          </a>
          <button onClick={onOpenQuoteModal} className="w-full bg-primary hover:bg-primary/90 text-white px-4 py-3 rounded-lg font-bold text-sm transition-all shadow-lg shadow-primary/20 whitespace-nowrap mt-2">
            Zatražite Ponudu
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = ({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get("fullName")?.toString() || "";
    const data = {
      firstName: fullName.split(" ")[0] || "",
      lastName: fullName.split(" ").slice(1).join(" ") || "",
      email: formData.get("email"),
      phone: formData.get("phone"),
      details: "Hero form request",
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error("Error submitting quote:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden bg-charcoal">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-primary/20 z-10"></div>
        <img 
          alt="Luxury modern house roof" 
          className="w-full h-full object-cover opacity-40 md:opacity-100" 
          src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=1920"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="max-w-7xl mx-auto w-full px-4 md:px-6 relative z-20">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left Foreground: Construction Workers - Hidden on small mobile, visible on tablet up */}
          <div className="hidden lg:block lg:col-span-4 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="absolute inset-0 bg-primary -rotate-6 rounded-2xl transform scale-105"></div>
              <motion.img 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                alt="Roofing construction workers" 
                className="relative rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-500 border-4 border-white" 
                src="https://images.unsplash.com/photo-1628413993904-94ecb60f1239?auto=format&fit=crop&q=80&w=800"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Center Content */}
          <div className="lg:col-span-4 text-center lg:text-left">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4 md:mb-6"
            >
              Profesionalni Krovopokrivači
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-6xl font-black text-white leading-[1.1] mb-4 md:mb-6 tracking-tight"
            >
              Popravite Krov Pre Nego Šteta Postane <span className="text-primary">Skupa</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-sm sm:text-base md:text-xl mb-6 md:mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Brze i pouzdane krovne usluge za kuće i firme.<br/>
              25+ godina iskustva • 5000+ uspešnih projekata • Licencirani i osigurani stručnjaci
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-2 justify-center lg:justify-start text-slate-300 text-xs sm:text-sm font-medium mb-6 md:mb-8"
            >
              <div className="flex items-center justify-center sm:justify-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Besplatna procena u roku od 24h</div>
              <div className="flex items-center justify-center sm:justify-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Hitne intervencije dostupne</div>
              <div className="flex items-center justify-center sm:justify-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Dugotrajna garancija</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start"
            >
              <button onClick={onOpenQuoteModal} className="w-full sm:w-auto bg-primary text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-sm md:text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/30">
                Besplatna Procena
              </button>
              <Link to="/projects" className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-sm md:text-lg hover:bg-white/20 transition-all text-center">
                Pogledajte Naše Radove
              </Link>
            </motion.div>
          </div>

          {/* Right Foreground: Contact Form Card */}
          <div className="lg:col-span-4 mt-8 lg:mt-0 w-full max-w-md mx-auto lg:max-w-none">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 md:p-8 shadow-2xl border border-white/10"
            >
              {isSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold">Uspešno poslato!</h3>
                  <p className="text-slate-500 text-sm">Kontaktiraćemo Vas uskoro.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="text-primary font-bold text-sm hover:underline"
                  >
                    Pošalji ponovo
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-lg md:text-2xl font-bold mb-1 md:mb-2">Dobijte Tačnu Procenu za Vaš Krov</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] md:text-sm mb-4 md:mb-6">Odgovaramo u roku od 24h — bez obaveze</p>
                  <form className="space-y-3 md:space-y-4" onSubmit={handleSubmit}>
                    <div>
                      <label className="block text-[10px] md:text-xs font-bold uppercase text-slate-400 mb-1">Puno Ime</label>
                      <input name="fullName" required className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary py-2 md:py-3 px-3 md:px-4 text-xs md:text-sm" placeholder="Petar Petrović" type="text"/>
                    </div>
                    <div>
                      <label className="block text-[10px] md:text-xs font-bold uppercase text-slate-400 mb-1">Email</label>
                      <input name="email" required className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary py-2 md:py-3 px-3 md:px-4 text-xs md:text-sm" placeholder="petar@primer.com" type="email"/>
                    </div>
                    <div>
                      <label className="block text-[10px] md:text-xs font-bold uppercase text-slate-400 mb-1">Telefon</label>
                      <input name="phone" required className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary py-2 md:py-3 px-3 md:px-4 text-xs md:text-sm" placeholder="060 1675078" type="tel"/>
                    </div>
                    <button 
                      disabled={isSubmitting}
                      className="w-full bg-primary text-white font-bold py-3 md:py-4 rounded-lg hover:bg-primary/90 transition-all mt-2 md:mt-4 text-sm md:text-base disabled:opacity-50" 
                      type="submit"
                    >
                      {isSubmitting ? "Slanje..." : "Pošalji zahtev"}
                    </button>
                    <p className="text-center text-[10px] md:text-xs text-slate-500 dark:text-slate-400 mt-2">Bez obaveze. Bez skrivenih troškova.</p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => (
  <div className="bg-primary/10 border-y border-primary/20 py-4 md:py-6 px-4">
    <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-4 md:gap-8 lg:gap-12 text-sm md:text-base font-bold text-slate-700 dark:text-slate-300 text-center">
      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0" /> 5000+ uspešno završenih projekata</span>
      <span className="hidden sm:block text-primary/30">•</span>
      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0" /> 25+ godina iskustva u industriji</span>
      <span className="hidden md:block text-primary/30">•</span>
      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0" /> Licencirani i osigurani izvođači</span>
      <span className="hidden lg:block text-primary/30">•</span>
      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0" /> Stotine zadovoljnih klijenata</span>
    </div>
  </div>
);

const Services = () => {
  const services = [
    { icon: <Wrench className="w-6 h-6" />, title: "Popravka Krova", desc: "Zaustavljamo curenje i oštećenja odmah — pre nego što naprave veću štetu." },
    { icon: <HardHat className="w-6 h-6" />, title: "Instalacija", desc: "Ugradnja novih krovova koji traju godinama — bez stalnih popravki." },
    { icon: <ClipboardCheck className="w-6 h-6" />, title: "Inspekcija", desc: "Detaljna provera stanja krova kako biste izbegli velike troškove u budućnosti." },
    { icon: <ArrowUpRight className="w-6 h-6" />, title: "Zamena Krova", desc: "Kompletna zamena starog krova modernim, energetski efikasnim rešenjima." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Održavanje", desc: "Redovno održavanje koje produžava vek vašeg krova i štedi novac." },
  ];

  return (
    <section className="py-12 md:py-24 px-4 md:px-6 bg-background-light dark:bg-background-dark" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h3 className="text-2xl md:text-5xl font-black mb-4 md:mb-6">Rešavamo Sve Probleme sa Krovom</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base max-w-2xl mx-auto">Od hitnih popravki do kompletne zamene – sve na jednom mestu.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group bg-white dark:bg-slate-900 p-4 sm:p-6 md:p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary transition-all shadow-sm flex flex-row sm:flex-col items-start gap-4 sm:gap-0"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center text-primary sm:mb-4 md:mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <div>
                <h4 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2 md:mb-3">{s.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section className="py-12 md:py-24 px-4 md:px-6 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <img 
              alt="Team at work" 
              className="rounded-xl shadow-lg mt-8 md:mt-12" 
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600"
              referrerPolicy="no-referrer"
            />
            <img 
              alt="Roofing equipment" 
              className="rounded-xl shadow-lg" 
              src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=600"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-primary p-4 md:p-8 rounded-xl text-white shadow-2xl">
            <span className="block text-2xl md:text-4xl font-black">25+</span>
            <span className="text-[10px] md:text-sm font-bold uppercase tracking-wider">Godina Iskustva</span>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-primary font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2 md:mb-3">O RoofsOnly</h2>
          <h3 className="text-2xl md:text-5xl font-black mb-4 md:mb-6 leading-tight">Gradimo Krovove Koji Zaista Štite</h3>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
            Ne pravimo samo krovove — rešavamo probleme i štitimo ono što Vam je najvažnije.<br/><br/>
            Već više od 25 godina pomažemo vlasnicima kuća i firmama da izbegnu skupe popravke i dobiju sigurna, dugotrajna rešenja.<br/><br/>
            Naš fokus je jednostavan: kvalitet, sigurnost i posao urađen kako treba — iz prvog puta.
          </p>
          <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
            {[
              "Licencirani i osigurani profesionalci",
              "Transparentne cene bez iznenađenja",
              "Ekološki prihvatljivi materijali"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-4 h-4 md:w-5 md:h-5 shrink-0" />
                <span className="font-semibold text-sm md:text-base text-slate-700 dark:text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
          <button className="w-full sm:w-auto bg-charcoal text-white px-8 py-3 md:py-4 rounded-lg font-bold hover:bg-slate-800 transition-all text-sm md:text-base">Saznajte Više O Nama</button>
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const features = [
    { icon: <Zap />, title: "⚡ Dolazimo brzo", desc: "Reagujemo u roku od 24h, čak i za hitne slučajeve." },
    { icon: <Award />, title: "🛠 Provereni majstori", desc: "Iskusni tim sa hiljadama uspešnih projekata." },
    { icon: <CreditCard />, title: "💳 Fleksibilno plaćanje", desc: "Mogućnosti finansiranja bez opterećenja budžeta." },
    { icon: <Shield />, title: "🛡 Garancija na rad", desc: "Stojimo iza svakog projekta dugoročnom garancijom." },
  ];

  return (
    <section className="py-12 md:py-24 px-4 md:px-6 bg-charcoal text-white relative overflow-hidden" id="why-us">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2 md:mb-3">Zašto Izabrati Nas</h2>
          <h3 className="text-2xl md:text-5xl font-black mb-4 md:mb-6">Zašto Nas Klijenti Biraju</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-xl hover:bg-white/10 transition-all"
            >
              <div className="text-primary mb-4">{f.icon}</div>
              <h4 className="text-lg md:text-xl font-bold mb-2">{f.title}</h4>
              <p className="text-slate-400 text-xs md:text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    { type: "Stambeni", title: "Moderna Instalacija Škriljca", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800" },
    { type: "Komercijalni", title: "Ravan Krov Tržnog Centra", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" },
    { type: "Stambeni", title: "Restauracija Kulturnog Nasleđa", img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section className="py-12 md:py-24 px-4 md:px-6" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4 md:gap-6">
          <div>
            <h2 className="text-primary font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2 md:mb-3">Naš Rad</h2>
            <h3 className="text-2xl md:text-5xl font-black">Naši Radovi</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base mt-2">Pogledajte kvalitet koji isporučujemo svakodnevno.</p>
          </div>
          <Link to="/projects" className="text-primary font-bold flex items-center gap-2 hover:underline text-sm md:text-base">
            Pogledajte Ceo Portfolio <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((p, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl aspect-[4/3] w-full">
              <img 
                alt={p.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                src={p.img}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="inline-block text-primary text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1 opacity-80 group-hover:opacity-100 transition-opacity duration-500">{p.type}</span>
                <h5 className="text-white text-lg md:text-xl font-bold line-clamp-2 drop-shadow-md">{p.title}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Sara Janković", role: "vlasnica kuće", text: "Posle oluje smo mislili da će šteta biti ogromna. RoofsOnly je rešio sve brzo i bez stresa. Topla preporuka." },
    { name: "Milan Čolić", role: "menadžer objekta", text: "Profesionalni, tačni i pouzdani. Zamena krova završena bez prekida poslovanja." },
    { name: "Dejan Tomić", role: "agent za nekretnine", text: "Odlična komunikacija i precizan rad. Sve preporuke." },
  ];

  return (
    <section className="py-12 md:py-24 px-4 md:px-6 bg-slate-100 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h3 className="text-2xl md:text-5xl font-black mb-4 md:mb-6">Šta Kažu Naši Klijenti</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
              <div className="flex text-yellow-400 mb-3 md:mb-4">
                {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm md:text-base">star</span>)}
              </div>
              <p className="text-slate-600 dark:text-slate-400 italic mb-4 md:mb-6 text-sm md:text-base">"{r.text}"</p>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                  <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt={r.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h6 className="font-bold text-sm md:text-base">{r.name}</h6>
                  <span className="text-[10px] md:text-xs text-slate-500">{r.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = ({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) => {
  return (
    <section className="bg-primary py-12 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        <div className="flex-1">
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-black text-white text-center md:text-left mb-2 md:mb-4">Svaki dan čekanja može povećati štetu na Vašem krovu.</h3>
          <p className="text-white/90 text-center md:text-left text-sm md:text-xl">Pozovite danas i rešite problem na vreme.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full md:w-auto">
          <a className="w-full sm:w-auto bg-white text-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-black text-base md:text-xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2 whitespace-nowrap" href="tel:+381601675078">
            <Phone className="w-5 h-5 md:w-6 md:h-6" /> Pozovite odmah: 060 1675078
          </a>
          <button onClick={onOpenQuoteModal} className="w-full sm:w-auto bg-charcoal text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-base md:text-xl hover:bg-slate-900 transition-all whitespace-nowrap">
            Zatražite procenu
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-charcoal text-slate-400 py-12 md:py-16 px-4 md:px-6 border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <div className="p-1.5 bg-primary rounded-lg text-white">
              <Home className="w-4 h-4" />
            </div>
            <span className="text-white text-xl font-black uppercase tracking-tighter">RoofsOnly</span>
          </div>
          <p className="text-xs md:text-sm leading-relaxed mb-6">Više od 25 godina pomažemo vlasnicima kuća i firmama da zaštite svoje objekte sigurnim i dugotrajnim krovnim rešenjima.</p>
          <div className="flex gap-4">
            <a className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors" href="#"><Facebook className="w-4 h-4 md:w-5 md:h-5 text-white" /></a>
            <a className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors" href="#"><Twitter className="w-4 h-4 md:w-5 md:h-5 text-white" /></a>
            <a className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors" href="#"><Instagram className="w-4 h-4 md:w-5 md:h-5 text-white" /></a>
            <a className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors" href="#"><Youtube className="w-4 h-4 md:w-5 md:h-5 text-white" /></a>
          </div>
        </div>
        <div>
          <h5 className="text-white font-bold mb-4 md:mb-6 uppercase text-[10px] md:text-sm tracking-widest">Naše Usluge</h5>
          <ul className="space-y-2 md:space-y-3 text-xs md:text-sm">
            <li><a className="hover:text-primary transition-colors" href="#">Stambeni Krovovi</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Komercijalni Sistemi</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Hitne Popravke</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Inspekcije Krovova</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Instalacija Oluka</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-4 md:mb-6 uppercase text-[10px] md:text-sm tracking-widest">Brzi Linkovi</h5>
          <ul className="space-y-2 md:space-y-3 text-xs md:text-sm">
            <li><a className="hover:text-primary transition-colors" href="#about">O nama</a></li>
            <li><Link className="hover:text-primary transition-colors" to="/projects">Projekti</Link></li>
            <li><a className="hover:text-primary transition-colors" href="#services">Usluge</a></li>
            <li><a className="hover:text-primary transition-colors" href="#contact">Kontakt</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-4 md:mb-6 uppercase text-[10px] md:text-sm tracking-widest">Kontakt Info</h5>
          <ul className="space-y-3 md:space-y-4 text-xs md:text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="text-primary w-4 h-4 md:w-5 md:h-5 shrink-0" />
              <span>Stanka Vraza 37, Beograd</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-primary w-4 h-4 md:w-5 md:h-5 shrink-0" />
              <span>060 1675078</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-primary w-4 h-4 md:w-5 md:h-5 shrink-0" />
              <span>zdravo@roofsonly.rs</span>
            </li>
            <li className="flex items-center gap-3 pt-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-white font-bold">Otvoreno</span>
              <span className="text-slate-500">• Do 20:00h</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-10 md:mt-16 pt-8 text-center text-[10px] md:text-xs">
        <p>© 2026 RoofsOnly DOO. Sva prava zadržana. Licencirani i Osigurani Izvođač.</p>
      </div>
    </footer>
  );
};

const AllProjects = ({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) => {
  const allProjects = [
    { 
      type: "Stambeni", 
      title: "Moderna Instalacija Škriljca", 
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800", 
      desc: "Kompletno uklanjanje i instalacija vrhunskog krova od škriljca za moderan stambeni dom, poboljšavajući i izgled i izdržljivost.", 
      location: "Beograd, SRB", 
      year: "2023",
      stats: ["15% Uštede Energije", "Doživotna Garancija", "Završeno za 4 Dana"]
    },
    { 
      type: "Komercijalni", 
      title: "Ravan Krov Tržnog Centra", 
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800", 
      desc: "Instalacija visokoefikasnog TPO sistema ravnog krova za veliki tržni centar, osiguravajući dugoročnu otpornost na vremenske uslove i uštedu energije.", 
      location: "Novi Sad, SRB", 
      year: "2023",
      stats: ["Bez Prekida Rada", "TPO Sistem", "20 Godina Garancije"]
    },
    { 
      type: "Stambeni", 
      title: "Restauracija Kulturnog Nasleđa", 
      img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800", 
      desc: "Pažljiva restauracija krova istorijske kuće koristeći istorijski tačne materijale uz nadogradnju podloge za modernu zaštitu.", 
      location: "Niš, SRB", 
      year: "2022",
      stats: ["Istorijsko Odobrenje", "Prilagođeni Bakar", "Otporno na Vremenske Uslove"]
    },
    { 
      type: "Komercijalni", 
      title: "Industrijsko Skladište", 
      img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=800", 
      desc: "Zamena metalnog krova velikih razmera za industrijsko skladište, završena pre roka bez operativnih zastoja.", 
      location: "Kragujevac, SRB", 
      year: "2024",
      stats: ["5.000 m2", "Stojeći Šav", "Visoka Otpornost na Vetar"]
    },
    { 
      type: "Stambeni", 
      title: "Nadogradnja Prigradske Šindre", 
      img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800", 
      desc: "Nadograđena standardna prigradska kuća arhitektonskom šindrom, pružajući bolju otpornost na vetar i osvežen estetski izgled.", 
      location: "Subotica, SRB", 
      year: "2023",
      stats: ["Klasa 4 Otpornost na Udarce", "Otporno na Alge", "Instalacija Istog Dana"]
    },
    { 
      type: "Komercijalni", 
      title: "Renoviranje Poslovnog Parka", 
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", 
      desc: "Sveobuhvatno održavanje krova i ciljane popravke širom poslovnog parka sa više zgrada kako bi se produžio životni vek postojećih krovnih sistema.", 
      location: "Beograd, SRB", 
      year: "2024",
      stats: ["Više Zgrada", "Silikonski Premaz", "Produžen Životni Vek"]
    },
  ];

  return (
    <div className="pt-24 md:pt-32 pb-12 md:pb-24 px-4 md:px-6 min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4"
          >
            Dokazani Rezultati
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 md:mb-6 tracking-tight text-charcoal dark:text-white"
          >
            Naše Studije Slučaja i <span className="text-primary">Portfolio</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed"
          >
            Istražite našu sveobuhvatnu galeriju stambenih i komercijalnih krovopokrivačkih projekata. 
            Pogledajte kako smo pomogli vlasnicima nekretnina da zaštite svoje investicije vrhunskim materijalima i stručnim majstorstvom.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {allProjects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 group flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60"></div>
                <div className="absolute top-4 left-4 bg-primary text-white text-[10px] md:text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
                  {project.type}
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="flex items-center gap-3 text-white/90 text-xs font-semibold">
                    <span className="flex items-center gap-1 bg-charcoal/50 backdrop-blur-sm px-2 py-1 rounded-md"><MapPin className="w-3 h-3 text-primary" /> {project.location}</span>
                    <span className="flex items-center gap-1 bg-charcoal/50 backdrop-blur-sm px-2 py-1 rounded-md"><ClipboardCheck className="w-3 h-3 text-primary" /> {project.year}</span>
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-black mb-3 text-charcoal dark:text-white group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.desc}
                </p>
                
                <div className="space-y-2 mb-6">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Istaknuto u Projektu</p>
                  <ul className="grid grid-cols-1 gap-2">
                    {project.stats.map((stat, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {stat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button onClick={onOpenQuoteModal} className="w-full py-3.5 bg-slate-100 dark:bg-slate-700/50 text-charcoal dark:text-white rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 group/btn mt-auto">
                  Ostvarite Slične Rezultate <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* High Converting CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-charcoal rounded-3xl p-8 md:p-12 lg:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Spremni da Započnete Vaš Projekat?</h2>
            <p className="text-slate-300 text-base md:text-xl mb-8 leading-relaxed">
              Pridružite se stotinama zadovoljnih kupaca koji veruju RoofsOnly za svoje stambene i komercijalne krovopokrivačke potrebe. Dobijte detaljnu, besplatnu procenu danas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={onOpenQuoteModal} className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-2">
                Zatražite Besplatnu Ponudu <ArrowRight className="w-5 h-5" />
              </button>
              <a href="tel:+381601234567" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Pozovite (060) 123-4567
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Navbar onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Hero onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
                <TrustBar />
                <Services />
                <About />
                <WhyUs />
                <Projects />
                <Testimonials />
                <CTA onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
              </>
            } />
            <Route path="/projects" element={<AllProjects onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />} />
          </Routes>
        </main>
        <Footer />
        <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
      </div>
    </Router>
  );
}

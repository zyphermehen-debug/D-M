import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, CheckCircle2, Star, ArrowRight, Menu, X, Shield, Clock, Award, Hammer, Ruler, Search, ChevronRight, ChevronLeft, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    // Performance optimization: Passive event listeners for scroll-blocking events
    const options = { passive: true };
    const handleScrollEvent = () => {};
    window.addEventListener('touchstart', handleScrollEvent, options);
    window.addEventListener('wheel', handleScrollEvent, options);

    // Force requestAnimationFrame for smooth transitions
    let rafId: number;
    const smoothScroll = () => {
      rafId = requestAnimationFrame(smoothScroll);
    };
    rafId = requestAnimationFrame(smoothScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchstart', handleScrollEvent);
      window.removeEventListener('wheel', handleScrollEvent);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const navLinks = [
    { name: 'Početna', href: '#' },
    { name: 'Usluge', href: '#services' },
    { name: 'O nama', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Utisci', href: '#testimonials' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full",
      isScrolled ? "glass-nav py-3" : "bg-transparent py-5"
    )}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">DM</div>
          <span className={cn("text-xl md:text-2xl font-display font-extrabold tracking-tighter", isScrolled ? "text-secondary" : "text-white")}>
            D&M <span className="text-accent">KROVOVI</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-semibold transition-colors hover:text-accent",
                isScrolled ? "text-primary/80" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#estimate"
            className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-accent/20"
          >
            Besplatna Procena
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-primary" : "text-white"} /> : <Menu className={isScrolled ? "text-primary" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-semibold text-primary hover:text-accent"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#estimate"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-accent text-white px-6 py-3 rounded-xl text-center font-bold"
              >
                Besplatna Procena
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden w-full">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" 
          alt="Premium House with New Roof" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-secondary/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold mb-8">
            <Shield size={16} className="text-accent" />
            Licencirani, Osigurani i Najbolje Ocenjeni u Regionu
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-8 leading-[0.95] tracking-tight font-black">
            Pouzdani Krovovi <br />
            <span className="text-white">Izgrađeni Da <span className="text-accent underline decoration-white/20 underline-offset-8">Traju</span></span>
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-12 max-w-2xl font-medium leading-relaxed">
            Zaštitite svoju najveću investiciju uz D&M Krovove. Pružamo vrhunsku izradu i materijale sa doživotnom garancijom za vaš dom.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="#estimate"
              className="w-full sm:w-auto bg-accent hover:bg-accent-hover text-white px-10 py-5 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2 group shadow-xl shadow-accent/30"
            >
              Besplatna Procena
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:+381601234567"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Pozovite Odmah
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-8 text-white/60">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-accent" size={20} />
              <span className="font-medium">15+ Godina Iskustva</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-accent" size={20} />
              <span className="font-medium">Doživotna Garancija</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-accent" size={20} />
              <span className="font-medium">Besplatne Inspekcije</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Popravka Krova",
      description: "Brze i pouzdane popravke curenja, oštećenja od oluje i nedostajućih šindri radi zaštite vašeg doma.",
      icon: <Shield className="text-accent" size={32} />,
      image: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Zamena Krova",
      description: "Kompletne usluge uklanjanja i zamene krova koristeći vrhunske materijale za dugotrajnu zaštitu.",
      icon: <Award className="text-accent" size={32} />,
      image: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Inspekcija Krova",
      description: "Sveobuhvatne inspekcije u 21 tački za identifikaciju potencijalnih problema pre nego što postanu skupi.",
      icon: <Search className="text-accent" size={32} />,
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Hitne Intervencije",
      description: "24/7 hitne intervencije i popravke kada oštećenja od oluje neočekivano pogode vaš dom.",
      icon: <Clock className="text-accent" size={32} />,
      image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Naša Stručnost
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl text-primary mb-6"
          >
            Premium Rešenja za Krovove <br /> za Svaku Potrebu
          </motion.h2>
          <p className="text-gray-600 text-lg">
            Pružamo kompletan spektar krovnih usluga prilagođenih vašim specifičnim zahtevima, osiguravajući kvalitet i trajnost u svakom projektu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
              </div>
              <div className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  {React.cloneElement(service.icon as React.ReactElement, { className: "transition-colors duration-300" })}
                </div>
                <h3 className="text-2xl mb-4 text-primary">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#estimate" className="inline-flex items-center gap-2 text-accent font-bold group/link">
                  Saznajte Više <ChevronRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const stats = [
    { label: "Godina Iskustva", value: "15+" },
    { label: "Završenih Projekata", value: "2.5k" },
    { label: "Zadovoljnih Klijenata", value: "100%" },
    { label: "Stručnih Radnika", value: "45+" }
  ];

  const features = [
    {
      title: "Iskusan Tim",
      desc: "Naši majstori su stručno obučeni i visokokvalifikovani za sve krovne sisteme.",
      icon: <Hammer className="text-accent" />
    },
    {
      title: "Vrhunski Materijali",
      desc: "Koristimo isključivo premium materijale vodećih svetskih proizvođača.",
      icon: <Award className="text-accent" />
    },
    {
      title: "Brza i Pouzdana Usluga",
      desc: "Poštujemo vaše vreme i većinu projekata završavamo za samo 1-2 dana.",
      icon: <Clock className="text-accent" />
    },
    {
      title: "Povoljne Cene",
      desc: "Dobijte premium kvalitet po konkurentnim cenama uz fleksibilne opcije plaćanja.",
      icon: <Shield className="text-accent" />
    }
  ];

  return (
    <section id="about" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Zašto D&M Krovovi</span>
            <h2 className="text-4xl md:text-5xl text-primary mb-8 leading-tight">
              Mi Ne Gradimo Samo Krovove, <br /> Mi Gradimo Mirnu Savest
            </h2>
            <p className="text-gray-600 text-lg mb-12 leading-relaxed">
              D&M Krovovi su izbor od poverenja za vlasnike kuća i preduzeća već duže od 15 godina. Kombinujemo tradicionalnu izradu sa modernom tehnologijom kako bismo pružili krovna rešenja koja odolevaju vremenu.
            </p>

            <div className="grid sm:grid-cols-2 gap-12 mb-16 text-left">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-1">{feature.title}</h4>
                    <p className="text-gray-500 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-gray-100">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-extrabold text-primary mb-1">{stat.value}</div>
                  <div className="text-gray-500 text-xs uppercase tracking-wider font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "Moderni Rezidencijalni", category: "Zamena", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" },
    { title: "Komercijalni Kompleks", category: "Instalacija", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" },
    { title: "Luksuzna Vila", category: "Metalni Krov", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" },
    { title: "Istorijska Restauracija", category: "Popravka", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2070&auto=format&fit=crop" },
    { title: "Porodična Kuća", category: "Šindre", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop" },
    { title: "Industrijsko Skladište", category: "Ravni Krov", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" }
  ];

  return (
    <section id="portfolio" className="section-padding bg-secondary text-white w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Naš Portfolio</span>
            <h2 className="text-4xl md:text-6xl mb-6 text-white">Prikaz Naše <br /> Nedavne Izvrsnosti</h2>
            <p className="text-white/60 text-lg">
              Pogledajte neke od naših završenih projekata. Ponosni smo na svaku postavljenu šindru i svaki krov koji izgradimo.
            </p>
          </div>
          <a href="#estimate" className="bg-white text-secondary hover:bg-accent hover:text-white px-8 py-4 rounded-full font-bold transition-all">
            Pogledajte Sve Projekte
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-accent font-bold text-sm mb-2 uppercase tracking-widest">{project.category}</span>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <div className="mt-4 w-12 h-12 bg-accent rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <ArrowRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const testimonials = [
    {
      name: "Sara Jovanović",
      role: "Vlasnica Kuće",
      content: "D&M Krovovi su uradili neverovatan posao na zameni našeg krova. Bili su profesionalni, uredni i završili su pre roka. Topla preporuka!",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Marko Čenić",
      role: "Upravnik Zgrade",
      content: "Kao upravnik zgrade, potrebni su mi pouzdani izvođači. D&M je moj prvi izbor za sve krovne potrebe. Njihove inspekcije su temeljne, a rad vrhunski.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=michael"
    },
    {
      name: "Robert Davinić",
      role: "Vlasnik Preduzeća",
      content: "Imali smo veliko curenje u našem skladištu. D&M je odgovorio u roku od nekoliko sati i trajno ga popravio. Njihova hitna služba nam je uštedela hiljade u inventaru.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=robert"
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Utisci Klijenata</span>
          <h2 className="text-4xl md:text-5xl text-primary">Šta Naši Klijenti Kažu</h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-4">
                  <div className="bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 h-full flex flex-col">
                    <div className="flex gap-1 mb-6">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={18} className="fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-lg italic mb-8 flex-grow">"{t.content}"</p>
                    <div className="flex items-center gap-4">
                      <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                      <div>
                        <div className="font-bold text-primary">{t.name}</div>
                        <div className="text-gray-500 text-sm">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={scrollPrev}
            className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all z-10"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={scrollNext}
            className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all z-10"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Zatražite Ponudu", desc: "Popunite naš jednostavan formular ili nas pozovite da zakažete besplatnu inspekciju.", icon: "01" },
    { title: "Inspekcija", desc: "Naši stručnjaci vrše detaljnu proveru celokupnog krovnog sistema u 21 tački.", icon: "02" },
    { title: "Izvođenje Radova", desc: "Naša vešta ekipa izvodi projekat sa preciznošću i premium materijalima.", icon: "03" },
    { title: "Finalna Provera", desc: "Vršimo strogu proveru kvaliteta i temeljno čišćenje pre nego što odemo.", icon: "04" }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Naš Proces</span>
          <h2 className="text-4xl md:text-5xl text-primary">Kako Radimo</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gray-100 z-0" />
          
          {steps.map((step, index) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative z-10 text-center"
            >
              <div className="w-24 h-24 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl text-accent text-3xl font-black font-display">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadForm = () => {
  return (
    <section id="estimate" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 bg-primary p-12 md:p-20 text-white">
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Započnite</span>
            <h2 className="text-4xl md:text-6xl mb-8">Dobijte Besplatnu <br /> Procenu Krova</h2>
            <p className="text-white/60 text-lg mb-12">
              Spremni ste da zaštitite svoj dom najboljim krovom u poslu? Popunite formular i naš tim će vas kontaktirati u roku od 24 sata da zakaže besplatnu inspekciju.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-white/60 text-sm uppercase tracking-wider font-bold">Pozovite Nas Direktno</div>
                  <div className="text-xl font-bold">+381 60 123 4567</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-white/60 text-sm uppercase tracking-wider font-bold">Pošaljite Nam Email</div>
                  <div className="text-xl font-bold">hello@dmkrovovi.com</div>
                </div>
              </div>
            </div>

            <div className="mt-20 pt-10 border-t border-white/10 flex items-center gap-4">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-primary" />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-bold">Pridružite se 2.500+ Zadovoljnih Klijenata</div>
                <div className="text-white/40">Poverenje lokalnih vlasnika kuća</div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 p-12 md:p-20">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary uppercase tracking-wider">Ime i Prezime</label>
                  <input type="text" placeholder="Jovan Jovanović" className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-accent transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary uppercase tracking-wider">Broj Telefona</label>
                  <input type="tel" placeholder="+381 60 123 4567" className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary uppercase tracking-wider">Email Adresa</label>
                <input type="email" placeholder="jovan@primer.com" className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-accent transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary uppercase tracking-wider">Potrebna Usluga</label>
                <select className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-accent transition-colors appearance-none">
                  <option>Izaberite uslugu</option>
                  <option>Zamena Krova</option>
                  <option>Popravka Krova</option>
                  <option>Inspekcija</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary uppercase tracking-wider">Vaša Poruka</label>
                <textarea rows={4} placeholder="Recite nam nešto o vašem projektu..." className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-accent transition-colors resize-none"></textarea>
              </div>
              <button className="w-full bg-accent hover:bg-accent-hover text-white py-6 rounded-2xl text-xl font-bold shadow-xl shadow-accent/20 transition-all transform active:scale-[0.98]">
                Pošaljite Zahtev
              </button>
              <p className="text-center text-gray-400 text-sm">
                Slanjem se slažete sa našim uslovima i politikom privatnosti.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xl">DM</div>
              <span className="text-2xl font-display font-extrabold tracking-tighter">
                D&M <span className="text-accent">KROVOVI</span>
              </span>
            </div>
            <p className="text-white/60 leading-relaxed">
              Premium krovne usluge za stambene i poslovne objekte. Izgrađeno na poverenju, kvalitetu i 15+ godina izvrsnosti.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Brzi Linkovi</h4>
            <ul className="space-y-4 text-white/60">
              {['Početna', 'Usluge', 'O nama', 'Portfolio', 'Utisci', 'Kontakt'].map(item => (
                <li key={item}><a href="#" className="hover:text-accent transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Naše Usluge</h4>
            <ul className="space-y-4 text-white/60">
              {['Zamena Krova', 'Popravka Krova', 'Inspekcija Krova', 'Hitne Popravke'].map(item => (
                <li key={item}><a href="#" className="hover:text-accent transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Kontakt Informacije</h4>
            <ul className="space-y-6 text-white/60">
              <li className="flex gap-4">
                <MapPin className="text-accent shrink-0" size={20} />
                <span>Ulica Krovova 123, <br /> Beograd, Srbija</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-accent shrink-0" size={20} />
                <span>+381 60 123 4567</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-accent shrink-0" size={20} />
                <span>hello@dmkrovovi.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm">
          <p>© 2026 D&M Krovovi. Sva prava zadržana.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Politika Privatnosti</a>
            <a href="#" className="hover:text-white transition-colors">Uslovi Korišćenja</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyCTA = () => {
  return (
    <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden">
      <a 
        href="tel:+381601234567"
        className="flex items-center justify-center gap-3 bg-accent text-white py-4 rounded-2xl font-bold shadow-2xl shadow-accent/40 animate-bounce"
      >
        <Phone size={20} />
        Pozovite Odmah za Besplatnu Ponudu
      </a>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Portfolio />
        <Testimonials />
        <Process />
        <LeadForm />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}

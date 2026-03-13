import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import FloatingActions from "./components/FloatingActions";
import { motion } from "motion/react";
import { ShieldCheck, Award, MapPin, Mail, Phone, Instagram, Facebook, Twitter } from "lucide-react";
import { siteConfig } from "./config";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <Hero />

        {/* Guarantees Trust Bar */}
        <section className="py-12 bg-brand-gray border-b border-gray-200">
          <div className="section-padding mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {siteConfig.guarantees.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center gap-2">
                  <Icon className="text-brand-orange w-8 h-8" />
                  <h4 className="font-bold text-sm uppercase tracking-widest">{item.title}</h4>
                </div>
              );
            })}
          </div>
        </section>

        <Services />
        <BeforeAfter />
        <Reviews />
        <FAQ />

        {/* Final CTA */}
        <section className="py-24 section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-orange rounded-[48px] p-12 md:p-20 text-white text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl mb-8">Ready to <span className="italic font-light">Secure</span> Your Home?</h2>
              <p className="text-xl mb-12 max-w-2xl mx-auto text-white/90">
                Join over {siteConfig.trustSignals.testimonialsCount} happy homeowners who trust {siteConfig.company.name} for their protection. Get your free, no-obligation quote today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button className="bg-brand-dark text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all shadow-xl cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-orange relative overflow-hidden before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.7)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-[2000ms] hover:before:bg-[position:-100%_0,0_0] dark:before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%,transparent_100%)]">
                  Get My Free Quote
                </button>
                <a href={siteConfig.contact.phoneUrl} className="flex items-center justify-center gap-3 font-bold text-lg border-2 border-white/30 px-10 py-5 rounded-full hover:bg-white/10 transition-all cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-orange">
                  <Phone size={20} fill="currentColor" />
                  {siteConfig.contact.phoneFormatted}
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="bg-brand-dark text-white pt-24 pb-12">
        <div className="section-padding mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                {siteConfig.company.logoUrl ? (
                  <img src={siteConfig.company.logoUrl} alt={siteConfig.company.name} className={siteConfig.company.logoClassName || "max-h-12 md:max-h-16 w-auto max-w-[200px] md:max-w-[280px] object-contain rounded bg-white p-1"} />
                ) : (
                  <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white w-5 h-5">
                      <path d="M3 21h18M3 10l9-7 9 7v11H3V10z" />
                    </svg>
                  </div>
                )}
                {(!siteConfig.company.logoUrl || !siteConfig.company.logoHasName) && (
                  <span className="text-xl font-bold tracking-tighter">{siteConfig.company.name}</span>
                )}
              </div>
              <p className="text-white/60 leading-relaxed mb-8">
                {siteConfig.company.description}
              </p>
              <div className="flex gap-4">
                <a href={siteConfig.socials.instagram} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark text-white"><Instagram size={18} /></a>
                <a href={siteConfig.socials.facebook} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark text-white"><Facebook size={18} /></a>
                <a href={siteConfig.socials.twitter} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark text-white"><Twitter size={18} /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs text-brand-orange mb-8">Services</h4>
              <ul className="space-y-2 text-white/60">
                {siteConfig.services.map((service, i) => (
                  <li key={i}>
                    <a href="#services" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-brand-orange focus-visible:underline">
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs text-brand-orange mb-8">Company</h4>
              <ul className="space-y-2 text-white/60">
                <li><a href="#about" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-brand-orange focus-visible:underline">About Us</a></li>
                <li><a href="#projects" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-brand-orange focus-visible:underline">Our Projects</a></li>
                <li><a href="#reviews" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-brand-orange focus-visible:underline">Reviews</a></li>
                <li><a href="#faq" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-brand-orange focus-visible:underline">FAQ's</a></li>
                <li><a href="#contact" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-brand-orange focus-visible:underline">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs text-brand-orange mb-8">Contact</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-white/60">
                  <MapPin size={20} className="text-brand-orange shrink-0" />
                  <span>{siteConfig.contact.address}</span>
                </li>
                <li className="flex items-center gap-4 text-white/60">
                  <Phone size={20} className="text-brand-orange shrink-0" />
                  <span>{siteConfig.contact.phoneFormatted}</span>
                </li>
                <li className="flex items-center gap-4 text-white/60">
                  <Mail size={20} className="text-brand-orange shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/40 text-sm">
              © {siteConfig.company.year} {siteConfig.company.legalName} All rights reserved.
            </p>
            <div className="flex gap-4 md:gap-8 text-white/40 text-sm">
              <a href="#" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-white focus-visible:underline">Terms of Service</a>
              <a href="#" className="block py-2 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:text-white focus-visible:underline">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}

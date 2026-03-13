import { motion } from "motion/react";
import { Phone, ArrowRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { siteConfig } from "../config";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md py-3 shadow-sm text-brand-dark" : "bg-transparent py-6 text-white"
        }`}
    >
      <div className="section-padding mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {siteConfig.company.logoUrl ? (
            <img src={siteConfig.company.logoUrl} alt={siteConfig.company.name} className={siteConfig.company.logoClassName || "max-h-12 md:max-h-16 w-auto max-w-[200px] md:max-w-[280px] object-contain rounded"} />
          ) : (
            <div className="w-10 h-10 bg-brand-dark rounded-lg flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-white w-6 h-6"
              >
                <path d="M3 21h18M3 10l9-7 9 7v11H3V10z" />
                <path d="M9 21V10l3-2 3 2v11" />
              </svg>
            </div>
          )}
          {(!siteConfig.company.logoUrl || !siteConfig.company.logoHasName) && (
            <span className="text-xl font-bold tracking-tighter">
              {siteConfig.company.name}
            </span>
          )}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {["Services", "Projects", "Reviews", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium hover:text-brand-orange transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 rounded-md px-2 py-1"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={siteConfig.contact.phoneUrl}
            className="flex items-center gap-2 hover:text-brand-orange transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 rounded-md"
          >
            <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
              <Phone size={16} fill="currentColor" />
            </div>
            <span className="hidden sm:inline font-bold text-sm">{siteConfig.contact.phoneFormatted}</span>
          </a>
          <button className="hidden sm:flex items-center gap-2 bg-brand-dark text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-orange transition-all group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 relative overflow-hidden before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.7)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-[2000ms] hover:before:bg-[position:-100%_0,0_0] dark:before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%,transparent_100%)]">
            Free Quote
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            className="lg:hidden p-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark rounded-md"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-t p-6 flex flex-col gap-4 lg:hidden shadow-xl text-brand-dark"
        >
          {["Services", "Projects", "Reviews", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-lg font-semibold cursor-pointer focus:outline-none focus-visible:bg-gray-50 focus-visible:text-brand-orange rounded-md px-2 py-1"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 relative overflow-hidden before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.7)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-[2000ms] hover:before:bg-[position:-100%_0,0_0] dark:before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%,transparent_100%)]">
            Get a Free Quote
          </button>
        </motion.div>
      )}
    </header>
  );
}

import { motion } from "motion/react";
import { ShieldCheck, Clock, CheckCircle2 } from "lucide-react";
import { siteConfig } from "../config";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.heroImage}
          alt={`${siteConfig.company.name} Projects`}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/60 to-transparent"></div>
      </div>

      <div className="section-padding mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center pb-32 pt-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-2 rounded-full mb-6 backdrop-blur-md border border-brand-orange/30">
            <Clock size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">24/7 Emergency Repairs Available</span>
          </div>

          <h1 className="text-5xl md:text-7xl text-white mb-6 leading-[1.1]">
            <span className="text-brand-orange">{siteConfig.seo.primaryLocation}'s</span> {siteConfig.seo.heroSubtitle}
          </h1>

          <p className="text-xl text-white/80 mb-8 max-w-xl leading-relaxed">
            From rapid emergency leak repairs to complete roof installations. We offer a cast-iron <strong>{siteConfig.trustSignals.guaranteeYears}-Year Guarantee</strong> and <strong>0% Finance options</strong> available on all new roofs.
          </p>

          <div className="flex flex-wrap gap-6 mb-12">
            <div className="flex items-center gap-3 text-white">
              <ShieldCheck className="text-brand-orange" size={24} />
              <span className="font-medium">{siteConfig.trustSignals.guaranteeYears} Year Guarantee</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-brand-orange" size={24} />
              <span className="font-medium">No Upfront Payments</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white p-8 rounded-3xl shadow-2xl max-w-md mx-auto lg:ml-auto"
        >
          <h3 className="text-2xl font-bold mb-2">Claim Your Instant Quote</h3>
          <p className="text-gray-500 mb-6">Expert assessment within 24 hours.</p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all outline-none cursor-text"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Phone Number</label>
              <input
                type="tel"
                placeholder="07123 456 789"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all outline-none cursor-text"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Service Needed</label>
              <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all outline-none appearance-none cursor-pointer">
                {siteConfig.services.map((s, i) => (
                  <option key={i}>{s.title}</option>
                ))}
              </select>
            </div>
            <button className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold hover:bg-brand-dark transition-all shadow-lg shadow-brand-orange/20 cursor-pointer focus:outline-none focus:ring-4 focus:ring-brand-orange focus:ring-offset-2 relative overflow-hidden before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.7)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-[2000ms] hover:before:bg-[position:-100%_0,0_0] dark:before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%,transparent_100%)]">
              Get Instant Quote Now
            </button>
          </form>
        </motion.div>
      </div>

      {/* Trust Bar Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-xl border-t border-white/10 py-6 z-20 overflow-hidden flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 80 }}
          className="flex w-max opacity-80 hover:opacity-100 transition-opacity duration-500"
        >
          {/* Group 1 */}
          <div className="flex">
            {[...Array(4)].map((_, i) => (
              <div key={`g1-${i}`} className="flex gap-12 md:gap-24 pr-12 md:pr-24 flex-shrink-0">
                {siteConfig.guarantees.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={`${i}-${index}`} className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-white font-black drop-shadow-md">
                        <Icon className="w-6 h-6 outline-white" />
                      </div>
                      <span className="text-white text-xs font-bold tracking-widest uppercase">{item.title}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {/* Group 2 (Exact Duplicate for Seamless Loop) */}
          <div className="flex">
            {[...Array(4)].map((_, i) => (
              <div key={`g2-${i}`} className="flex gap-12 md:gap-24 pr-12 md:pr-24 flex-shrink-0">
                {siteConfig.guarantees.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={`${i}-${index}-dup`} className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-white font-black drop-shadow-md">
                        <Icon className="w-6 h-6 outline-white" />
                      </div>
                      <span className="text-white text-xs font-bold tracking-widest uppercase">{item.title}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

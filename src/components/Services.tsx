import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "../config";



export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-gray">
      <div className="section-padding mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl mb-6">Mastering Every <span className="text-brand-orange">Elevation.</span></h2>
            <p className="text-xl text-gray-600">
              We specialize in advanced roofing technologies and traditional craftsmanship to provide the ultimate protection for your property.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-brand-dark">100%</span>
              <span className="text-xs uppercase font-bold text-gray-500 tracking-widest">Satisfaction</span>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-brand-dark">{siteConfig.trustSignals.guaranteeYears}yr</span>
              <span className="text-xs uppercase font-bold text-gray-500 tracking-widest">Min Guarantee</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {siteConfig.services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-brand-gray rounded-2xl flex items-center justify-center mb-6 text-brand-dark group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl mb-3">{service.title}</h3>
                  <p className="text-gray-500 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider group-hover:text-brand-orange transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 rounded-md">
                    Learn More
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}

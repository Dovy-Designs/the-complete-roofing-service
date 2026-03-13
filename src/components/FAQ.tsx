import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "../config";



export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-gray-50">
            <div className="section-padding mx-auto max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-dark">
                        Frequently Asked <span className="text-brand-orange">Questions</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        Everything you need to know about our services, guarantees, and process.
                    </p>
                </div>

                <div className="space-y-4">
                    {siteConfig.faqs.map((faq, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div
                                key={index}
                                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-xl ${isOpen ? "border-brand-orange shadow-lg shadow-brand-orange/10" : "border-gray-200 hover:border-brand-orange/50"
                                    }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full text-left px-8 py-6 flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                                    aria-expanded={isOpen}
                                >
                                    <span className={`text-lg font-bold pr-8 transition-colors ${isOpen ? "text-brand-orange" : "text-brand-dark"}`}>
                                        {faq.question}
                                    </span>
                                    <div
                                        className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${isOpen ? "bg-brand-orange text-white" : "bg-gray-100 text-brand-dark"
                                            }`}
                                    >
                                        <ChevronDown
                                            size={20}
                                            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
                                        />
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="px-8 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-6">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

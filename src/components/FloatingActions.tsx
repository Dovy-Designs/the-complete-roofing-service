import { MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../config";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
      <motion.a
        href={siteConfig.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center px-6 shadow-2xl shadow-green-500/20 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 overflow-hidden group"
      >
        <MessageCircle size={28} fill="currentColor" className="mr-3" />
        <span className="font-bold tracking-tight pr-2">Quote via WhatsApp</span>
      </motion.a>

      <motion.a
        href={siteConfig.contact.phoneUrl}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-2xl shadow-brand-orange/20 sm:hidden cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
      >
        <Phone size={24} fill="currentColor" />
      </motion.a>
    </div>
  );
}

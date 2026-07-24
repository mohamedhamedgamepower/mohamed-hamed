"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { contactInfo } from "@/lib/content";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={contactInfo.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
      <MessageCircle size={24} className="relative" />
    </motion.a>
  );
}

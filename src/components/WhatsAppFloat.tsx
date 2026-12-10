import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { openWhatsApp } from '../lib/whatsapp'

export function WhatsAppFloat() {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.95 }}
      onClick={() => openWhatsApp()}
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-[transform,box-shadow,background-color] duration-200 hover:bg-[#20bd5a] hover:shadow-[0_12px_32px_rgba(37,211,102,0.45)] sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-6 w-6" />
    </motion.button>
  )
}

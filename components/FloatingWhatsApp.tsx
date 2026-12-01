import {MessageCircle} from 'lucide-react';
import {BUSINESS_INFO} from '../data/businessData';

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${BUSINESS_INFO.phone1WhatsApp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp at ${BUSINESS_INFO.phone1Display}`}
      className="fixed bottom-4 right-4 z-30 inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#C6B39F] bg-[#25211D] px-4 text-xs font-medium tracking-[0.06em] text-[#FFFCF8] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#3A342E] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-4 w-4 text-[#EDE5DC]" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}

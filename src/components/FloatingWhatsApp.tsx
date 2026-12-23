import React from 'react';
import { CONTACT } from '../data/loanData';
import { WhatsAppIcon } from './Navbar';

export const FloatingWhatsApp: React.FC = () => (
  <a
    href={CONTACT.whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escribir por WhatsApp"
    title="¿Dudas? Hablemos por WhatsApp"
    className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-8px_rgba(37,211,102,0.65)] transition-all duration-300 hover:scale-105 hover:bg-[#1EBE5B] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
  >
    <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
  </a>
);

import { MessageCircle } from 'lucide-react';
import { FOUNDATION } from '../../data/foundation.js';
import { useDonationModal } from '../../context/DonationModalContext.jsx';

export function FloatingWhatsApp() {
  const { isOpen } = useDonationModal();

  // Hide when donation wizard is open so it never obstructs mobile forms
  if (isOpen) return null;

  return (
    <a
      href={FOUNDATION.whatsappUrl('Hello Academy of Alchemists Foundation, I have an enquiry.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-medium text-white shadow-lg ring-1 ring-gold/40 transition-transform hover:scale-105 hover:bg-forest-light"
    >
      <MessageCircle className="h-5 w-5 text-gold" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}


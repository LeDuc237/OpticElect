import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = "+237659507297";
  const message = "Bonjour OPTIC ELECT, je souhaite obtenir un devis pour vos services d'électricité. Merci !";
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\+/, '')}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button bg-green-500 hover:bg-green-600 text-white p-5 rounded-full shadow-2xl transition-all transform hover:scale-125 flex items-center gap-3 font-bold text-lg"
      aria-label="Contactez-nous sur WhatsApp"
      title="Contactez-nous sur WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="hidden sm:inline mr-2">WhatsApp</span>
    </a>
  );
}

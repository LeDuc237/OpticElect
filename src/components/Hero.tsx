import { Zap, MessageCircle, PhoneCall } from 'lucide-react';

export default function Hero() {
  const whatsappNumber = "+237659507297";
  const message = "Bonjour, je souhaite obtenir un devis pour vos services d'électricité.";
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\+/, '')}?text=${encodeURIComponent(message)}`;

  return (
    <section id="accueil" className="relative gradient-blue-yellow text-white pt-32 pb-20 md:py-40 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block mb-8">
            <Zap className="w-28 h-28 text-yellow-300 animate-bounce" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            OPTIC ELECT
          </h1>

          <p className="text-2xl md:text-3xl mb-4 text-yellow-200 font-semibold">
            Une équipe, un service sérieux pour vous éclairer
          </p>

          <p className="text-lg md:text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Votre partenaire en électricité bâtiment et industrielle au Cameroun. Solutions complètes et professionnelles.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-3 text-lg hover:shadow-2xl"
            >
              <MessageCircle size={24} />
              WhatsApp - Devis Gratuit
            </a>

            <a
              href="tel:+237659507297"
              className="btn-primary flex items-center gap-3 text-lg hover:shadow-2xl"
            >
              <PhoneCall size={24} />
              +237 659 507 297
            </a>
          </div>

          <div className="mt-12 text-gray-100">
            <p className="text-lg font-semibold">Disponible 24/7 pour vos urgences électriques</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}

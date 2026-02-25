import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  const whatsappNumber = "+237659507297";
  const alternateNumber = "+237651009500";
  const message = "Bonjour, je souhaite obtenir un devis pour vos services d'électricité.";
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\+/, '')}?text=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title text-blue-800">
            Contactez-Nous
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nous sommes prêts à répondre à vos questions et vous fournir un devis gratuit
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-400 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-800 mb-8">
              Nos Coordonnées
            </h3>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-l-4 border-blue-600 hover:shadow-lg transition-all">
              <Phone className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-blue-900 mb-2">Téléphones</p>
                <a href="tel:+237659507297" className="block text-lg text-blue-700 font-semibold hover:text-yellow-500 transition-colors mb-2">
                  +237 659 507 297
                </a>
                <a href="tel:+237651009500" className="block text-lg text-blue-700 font-semibold hover:text-yellow-500 transition-colors">
                  +237 651 009 500
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border-l-4 border-green-600 hover:shadow-lg transition-all">
              <MessageCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-green-900 mb-2">WhatsApp</p>
                <p className="text-gray-700">Contactez-nous directement sur WhatsApp pour une réponse rapide</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-l-4 border-blue-600 hover:shadow-lg transition-all">
              <MapPin className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-blue-900 mb-2">Localisation</p>
                <p className="text-gray-700">Cameroun - Service partout au pays</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-l-4 border-blue-600 hover:shadow-lg transition-all">
              <Clock className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-blue-900 mb-2">Horaires</p>
                <p className="text-gray-700">Disponible 24/7 pour vos urgences</p>
              </div>
            </div>
          </div>

          <div className="gradient-blue-yellow p-8 rounded-xl text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-6">Demandez un Devis Gratuit</h3>
            <p className="mb-8 text-yellow-100 text-lg">
              Contactez-nous dès maintenant pour obtenir un devis personnalisé et sans engagement pour tous vos besoins en électricité.
            </p>

            <div className="space-y-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full flex items-center justify-center gap-2 text-lg font-bold hover:shadow-2xl"
              >
                <MessageCircle size={24} />
                Contacter sur WhatsApp
              </a>

              <a
                href="tel:+237659507297"
                className="btn-primary w-full flex items-center justify-center gap-2 text-lg font-bold hover:shadow-2xl"
              >
                <Phone size={24} />
                Appeler Maintenant
              </a>
            </div>

            <p className="mt-8 text-center text-yellow-100 font-semibold">
              Réponse en moins de 1 heure
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

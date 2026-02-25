import { Zap, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="OPTIC ELECT" className="h-12 w-12" />
              <h3 className="text-2xl font-bold">OPTIC ELECT</h3>
            </div>
            <p className="text-blue-100 text-lg">
              Une équipe, un service sérieux pour vous éclairer. Votre partenaire en électricité bâtiment et industrielle au Cameroun.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Nos Spécialités</h3>
            <ul className="space-y-2 text-blue-100">
              <li className="hover:text-yellow-300 transition-colors">Électricité Bâtiment</li>
              <li className="hover:text-yellow-300 transition-colors">Électricité Industrielle</li>
              <li className="hover:text-yellow-300 transition-colors">Énergies Renouvelables</li>
              <li className="hover:text-yellow-300 transition-colors">Systèmes de Sécurité</li>
              <li className="hover:text-yellow-300 transition-colors">Maintenance & Entretien</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Contact Rapide</h3>
            <div className="space-y-4">
              <a href="tel:+237659507297" className="flex items-center gap-3 text-blue-100 hover:text-yellow-300 transition-colors group">
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-semibold">+237 659 507 297</span>
              </a>
              <a href="tel:+237651009500" className="flex items-center gap-3 text-blue-100 hover:text-yellow-300 transition-colors group">
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-semibold">+237 651 009 500</span>
              </a>
              <a href="https://wa.me/237659507297?text=Bonjour%20OPTIC%20ELECT" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-blue-100 hover:text-green-300 transition-colors group">
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-semibold">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-700 pt-8 text-center text-blue-200">
          <p>&copy; {currentYear} OPTIC ELECT. Tous droits réservés. Cameroun</p>
        </div>
      </div>
    </footer>
  );
}

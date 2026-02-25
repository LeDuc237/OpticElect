import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="gradient-blue-light text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="OPTIC ELECT" className="h-16 w-16" />
            <div>
              <div className="text-2xl font-bold">OPTIC ELECT</div>
              <div className="text-xs text-yellow-300">Une équipe, un service sérieux</div>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 items-center">
            <button onClick={() => scrollToSection('accueil')} className="hover:text-yellow-300 transition font-semibold">Accueil</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-yellow-300 transition font-semibold">Services</button>
            <button onClick={() => scrollToSection('pourquoi')} className="hover:text-yellow-300 transition font-semibold">Pourquoi Nous</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-yellow-300 transition font-semibold">Contact</button>
          </nav>

          <div className="hidden md:flex gap-3">
            <a href="tel:+237659507297" className="btn-secondary text-sm flex items-center gap-2">
              <Phone size={18} />
              Appeler
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden bg-blue-700 pb-4 rounded-lg mt-2 space-y-2">
            <button onClick={() => scrollToSection('accueil')} className="block w-full text-left px-4 py-3 hover:bg-blue-600 rounded font-semibold">Accueil</button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-3 hover:bg-blue-600 rounded font-semibold">Services</button>
            <button onClick={() => scrollToSection('pourquoi')} className="block w-full text-left px-4 py-3 hover:bg-blue-600 rounded font-semibold">Pourquoi Nous</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-3 hover:bg-blue-600 rounded font-semibold">Contact</button>
            <a href="tel:+237659507297" className="block w-full text-left px-4 py-3 hover:bg-blue-600 rounded font-semibold text-yellow-300">Appeler: +237 6 59 50 72 97</a>
          </nav>
        )}
      </div>
    </header>
  );
}

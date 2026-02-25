import { Lightbulb, Home, Building2, Wrench, Shield, Zap, Radio, RotateCcw, BatteryCharging } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Zap,
      title: "Électricité Bâtiment",
      description: "Installation et réparation pour habitations et locaux commerciaux"
    },
    {
      icon: Building2,
      title: "Électricité Industrielle",
      description: "Solutions complètes pour usines et grandes installations"
    },
    {
      icon: Lightbulb,
      title: "Luminaires Design",
      description: "Sélection et installation de luminaires modernes et élégants"
    },
    {
      icon: Shield,
      title: "Systèmes de Sécurité",
      description: "Caméras, alarmes et contrôle d'accès professionnel"
    },
    {
      icon: BatteryCharging,
      title: "Énergies Renouvelables",
      description: "Panneaux solaires et systèmes d'énergie durable"
    },
    {
      icon: Radio,
      title: "Automatisme",
      description: "Systèmes d'automation et domotique intelligente"
    },
    {
      icon: Wrench,
      title: "Installation Antennes TV",
      description: "Installation et maintenance d'antennes satellite et TNT"
    },
    {
      icon: RotateCcw,
      title: "Rénovation",
      description: "Rénovation complète des installations électriques anciennes"
    },
    {
      icon: Zap,
      title: "Entretien & Maintenance",
      description: "Maintenance préventive et contrôles réguliers"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title text-blue-800">
            Nos Spécialités
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Services électriques complets et professionnels pour tous vos besoins
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-400 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card hover:border-yellow-400 group"
            >
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:from-yellow-400 group-hover:to-yellow-500 transition-all">
                <service.icon className="w-8 h-8 text-white group-hover:text-blue-900 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

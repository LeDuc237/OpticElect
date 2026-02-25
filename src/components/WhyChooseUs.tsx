import { CheckCircle, Award, Clock, ThumbsUp, Briefcase, Users } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Award,
      title: "Expertise Certifiée",
      description: "Électriciens qualifiés avec des années d'expérience"
    },
    {
      icon: Clock,
      title: "Intervention Rapide",
      description: "Disponible 24/7 pour vos urgences électriques"
    },
    {
      icon: ThumbsUp,
      title: "Qualité Garantie",
      description: "Garantie sur tous nos travaux et services"
    },
    {
      icon: CheckCircle,
      title: "Devis Gratuit",
      description: "Estimation sans engagement et tarifs transparents"
    },
    {
      icon: Briefcase,
      title: "Service Professionnel",
      description: "Respect des normes et standards internationaux"
    },
    {
      icon: Users,
      title: "Équipe Sérieuse",
      description: "Une équipe dédiée à votre satisfaction"
    }
  ];

  return (
    <section id="pourquoi" className="py-20 gradient-blue-yellow text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pourquoi Nous Choisir ?
          </h2>
          <p className="text-lg text-yellow-100 max-w-2xl mx-auto mb-4">
            Une équipe, un service sérieux pour vous éclairer
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="p-8 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all transform hover:scale-105 border border-white/20"
            >
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <reason.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-center">
                {reason.title}
              </h3>
              <p className="text-center text-yellow-100">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

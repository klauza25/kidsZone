import React from 'react';
import { Laptop, BookOpen, Heart, Gamepad2, Lightbulb, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Laptop className="h-12 w-12 text-blue-500" />,
      title: 'Initiation Informatique',
      description: 'Découverte de l’ordinateur, bureautique, codage ludique.',
    },
    {
      icon: <BookOpen className="h-12 w-12 text-purple-500" />,
      title: 'Ateliers Éducatifs',
      description: 'Soutien scolaire, anglais, maths, sciences par le jeu.',
    },
    {
      icon: <Heart className="h-12 w-12 text-red-500" />,
      title: 'Développement Personnel',
      description: 'Confiance en soi, gestion des émotions, leadership.',
    },
    {
      icon: <Gamepad2 className="h-12 w-12 text-green-500" />,
      title: 'Espace Ludique',
      description: 'Jeux de société, activités créatives, détente encadrée.',
    },
    {
      icon: <Lightbulb className="h-12 w-12 text-yellow-500" />,
      title: 'Créativité & Innovation',
      description: 'Robotique, arts numériques, projets collaboratifs.',
    },
    {
      icon: <Users className="h-12 w-12 text-pink-500" />,
      title: 'Club des Jeunes Leaders',
      description: 'Débats, prise de parole, projets communautaires.',
    },
  ];

  return (
    <div className='m-10'>
      <h2 id='services' className="text-3xl m-10 font-bold text-center mb-4 text-gray-800">
        Nos Services
      </h2>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        Un accompagnement complet pour apprendre, grandir et s’amuser.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 text-center"
          >
            <div className="flex justify-center mb-4">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
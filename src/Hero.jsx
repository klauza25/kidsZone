import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Arrière-plan : dégradé dynamique */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-300 via-purple-200 to-pink-200"></div>

      {/* Bulles animées (décoratives) */}
      <motion.div
        animate={{
          y: [-20, 20],
          scale: [1, 1.2, 1],
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, repeatType: "reverse" },
          scale: { duration: 3, repeat: Infinity },
        }}
        className="absolute top-1/4 left-10 w-16 h-16 bg-yellow-300 rounded-full opacity-60"
      />
      <motion.div
        animate={{
          y: [-10, 10],
          scale: [1, 1.1, 1],
        }}
        transition={{
          y: { duration: 5, repeat: Infinity, repeatType: "reverse" },
          scale: { duration: 4, repeat: Infinity },
        }}
        className="absolute top-1/3 right-16 w-12 h-12 bg-green-300 rounded-full opacity-70"
      />
      <motion.div
        animate={{
          y: [-15, 15],
          scale: [1, 1.15, 1],
        }}
        transition={{
          y: { duration: 6, repeat: Infinity, repeatType: "reverse" },
          scale: { duration: 5, repeat: Infinity },
        }}
        className="absolute bottom-1/3 left-20 w-10 h-10 bg-pink-300 rounded-full opacity-60"
      />
      <motion.div
        animate={{
          y: [-25, 25],
          scale: [1, 1.3, 1],
        }}
        transition={{
          y: { duration: 7, repeat: Infinity, repeatType: "reverse" },
          scale: { duration: 6, repeat: Infinity },
        }}
        className="absolute bottom-1/4 right-10 w-14 h-14 bg-blue-300 rounded-full opacity-50"
      />

      {/* Contenu principal */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Logo (optionnel) */}
        {/* <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img src={logo} alt="Logo KidsZone" className="h-20 w-auto mx-auto mb-4" />
        </motion.div> */}

        {/* Titre principal */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500"
        >
          Bienvenue dans l’univers de <span className="text-pink-500">KidsZone</span> !
        </motion.h1>

        {/* Sous-titre animé */}
        <motion.p
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-lg md:text-2xl mb-8 text-purple-700 font-medium"
        >
          Où l’apprentissage rencontre le plaisir ! 🌟
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-sm md:text-lg mb-10 text-gray-700 max-w-2xl mx-auto"
        >
          Pour les enfants de 5 à 20 ans à Brazzaville – Éducation, jeu, numérique & développement personnel.
        </motion.p>

        {/* Boutons CTA */}
        <div className="space-x-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg text-lg"
          >
            Inscrire mon enfant
          </motion.button>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white text-gray-800 border-2 border-gray-300 hover:border-pink-400 font-bold py-3 px-8 rounded-full shadow text-lg transition"
          >
            Découvrir nos ateliers
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
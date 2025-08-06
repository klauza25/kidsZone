import React, { useState } from "react";
import img1 from './assets/Fichier4.png'

const Gallery = () => {
  // Simuler des photos d'activités (tu pourras remplacer par tes vraies images)
  const photos = [
    { id: 1, src: `{img1}`, alt: "Atelier informatique" },
    { id: 2, src: "/gallery/activity2.jpg", alt: "Jeux éducatifs" },
    { id: 3, src: "/gallery/activity3.jpg", alt: "Développement personnel" },
    { id: 4, src: "/gallery/activity4.jpg", alt: "Club robotique" },
    { id: 5, src: "/gallery/activity5.jpg", alt: "Arts plastiques" },
    { id: 6, src: "/gallery/activity6.jpg", alt: "Présentation orale" },
    { id: 7, src: "/gallery/activity7.jpg", alt: "Jeu de rôle" },
    { id: 8, src: "/gallery/activity8.jpg", alt: "Anniversaire au centre" },
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  // Ouvrir la modale
  const openModal = (photo) => {
    setSelectedImage(photo);
  };

  // Fermer la modale
  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Titre */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            📸 Galerie d'activités
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez les moments de joie, d'apprentissage et de créativité vécus par les enfants à KidsZone.
          </p>
        </div>

        {/* Grille de photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:scale-105 cursor-pointer group"
              onClick={() => openModal(photo)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.src = "https://placehold.co/300x200/FFD700/000000?text=Photo";
                }}
              />
              {/* Overlay au survol */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <p className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {photo.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modale d'image agrandie */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
            aria-modal="true"
            role="dialog"
          >
            <div className="relative max-w-3xl max-h-full">
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white text-2xl font-bold hover:text-yellow-300 transition"
                aria-label="Fermer"
              >
                ✕
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-96 object-contain rounded-lg shadow-2xl"
                onError={(e) => {
                  e.target.src = "https://placehold.co/800x600/FFD700/000000?text=Image+non+disponible";
                }}
              />
              <p className="text-center text-white mt-4 text-lg">{selectedImage.alt}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
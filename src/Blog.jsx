import React, { useState } from "react";

const Blog = () => {
  // Données simulées (tu pourras les remplacer par un appel API plus tard)
  const articles = [
    {
      id: 1,
      title: "🎉 Ateliers vacances février : inscriptions ouvertes !",
      excerpt:
        "Profitez des vacances pour inscrire votre enfant à nos ateliers ludiques et éducatifs : robotique, arts plastiques, anglais par le jeu et bien plus !",
      date: "15 août 2025",
      category: "Actualité",
      color: "bg-blue-100 text-blue-800",
      icon: "📚",
    },
    {
      id: 2,
      title: "👏 Témoignage d’un jeune développeur de 14 ans",
      excerpt:
        "« Grâce à KidsZone, j’ai appris à coder mes premiers jeux. Aujourd’hui, je participe à un hackathon national ! » – Mwana, 14 ans",
      date: "10 août 2025",
      category: "Témoignage",
      color: "bg-green-100 text-green-800",
      icon: "🌟",
    },
    {
      id: 3,
      title: "🤝 KidsZone partenaire de l’UNICEF Congo",
      excerpt:
        "Nous sommes fiers d’annoncer notre nouveau partenariat avec UNICEF Congo pour développer l’accès au numérique éducatif pour les enfants vulnérables.",
      date: "5 août 2025",
      category: "Partenariat",
      color: "bg-purple-100 text-purple-800",
      icon: "🌍",
    },
    {
      id: 4,
      title: "🎨 Nouvel atelier : Arts numériques et dessin animé",
      excerpt:
        "Dès septembre, découvrez notre nouveau module de création numérique : dessin animé, montage vidéo et storytelling avec tablette.",
      date: "1 août 2025",
      category: "Nouveauté",
      color: "bg-yellow-100 text-yellow-800",
      icon: "🖌️",
    },
  ];

  const [selectedArticle, setSelectedArticle] = useState(null);

  const openModal = (article) => {
    setSelectedArticle(article);
  };

  const closeModal = () => {
    setSelectedArticle(null);
  };

  return (
    <section className="py-16 m-10 bg-white">
      <div className="container mx-auto px-6">
        {/* Titre */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            📰 Dernières Nouvelles
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Restez informés des événements, témoignages et nouveautés de KidsZone.
          </p>
        </div>

        {/* Grille des articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => openModal(article)}
            >
              <div className="p-6">
                {/* Catégorie + icône */}
                <div className="flex items-center mb-3 space-x-2">
                  <span className="text-lg">{article.icon}</span>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${article.color}`}
                  >
                    {article.category}
                  </span>
                </div>

                {/* Titre */}
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {article.title}
                </h3>

                {/* Extrait */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {article.excerpt}
                </p>

                {/* Date */}
                <p className="text-sm text-gray-500"> Publié le {article.date}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Modale article complet */}
        {selectedArticle && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="bg-white rounded-xl max-w-2xl max-h-full overflow-y-auto p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-2xl font-bold"
                aria-label="Fermer"
              >
                ✕
              </button>

              <div className="flex items-center mb-4 space-x-2">
                <span className="text-2xl">{selectedArticle.icon}</span>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${selectedArticle.color}`}
                >
                  {selectedArticle.category}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {selectedArticle.title}
              </h2>

              <p className="text-gray-700 leading-relaxed mb-4 whitespace-pre-line">
                {selectedArticle.excerpt}
              </p>

              <p className="text-sm text-gray-500">
                Publié le {selectedArticle.date}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
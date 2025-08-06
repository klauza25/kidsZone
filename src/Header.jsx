import React, { useState } from "react";
import logo from './assets/Fichier4.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img 
            src={logo} 
            alt="KidsZone - Éducation et jeu pour enfants" 
            className="h-12 md:h-14 w-auto object-contain" 
          />
        </div>

        {/* Menu Desktop */}
        <nav className="hidden md:flex space-x-8 items-center">
          {["Accueil", "Services", "Galerie", "Blog", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-700 hover:text-blue-600 font-medium transition duration-300 hover:scale-105 hover:underline hover:underline-offset-4"
            >
              {item}
            </a>
          ))}
          <a
            href="#parent"
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-purple-300"
          >
            Espace Parent
          </a>
        </nav>

        {/* Bouton Hamburger (Mobile) */}
        <button
          className="md:hidden text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 rounded"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label="Menu de navigation"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <nav 
          className="md:hidden bg-white border-t border-gray-200 px-6 py-4 animate-fadeInDown"
          role="menu"
        >
          <ul className="space-y-4 text-center">
            {["Accueil", "Services", "Galerie", "Blog", "Contact"].map((item) => (
              <li key={item} role="menuitem">
                <a
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-700 font-medium hover:text-blue-600 hover:scale-105 transition-transform duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
            <li role="menuitem">
              <a
                href="#parent"
                className="block bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-2.5 rounded-full shadow hover:shadow-md transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Espace Parent
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

// Animation CSS à ajouter dans index.css
const styles = document.createElement('style');
styles.innerHTML = `
  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fadeInDown {
    animation: fadeInDown 0.3s ease-out;
  }
`;
document.head.appendChild(styles);

export default Header;
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-menthe shadow-md p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-white select-none cursor-default">
          Labecare
        </h1>

        {/* Bouton hamburger visible sur petits écrans */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Navigation desktop */}
        <nav className="hidden md:flex space-x-6 items-center">
          <Link
            to="/"
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            Accueil
          </Link>
          <Link
            to="/a-propos"
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            À propos
          </Link>
          <Link
            to="/services"
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            Services
          </Link>
          <Link
            to="/rendez-vous"
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            Rendez-vous
          </Link>
          <Link
            to="/connexion"
            className="btn btn-outline border-white text-white font-semibold px-5 py-2 rounded hover:bg-white hover:text-menthe transition-colors duration-300"
          >
            Connexion
          </Link>
        </nav>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <nav className="md:hidden mt-4 bg-menthe shadow-lg rounded-lg p-4 flex flex-col space-y-3 max-w-xs mx-auto">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            Accueil
          </Link>
          <Link
            to="/a-propos"
            onClick={() => setIsOpen(false)}
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            À propos
          </Link>
          <Link
            to="/services"
            onClick={() => setIsOpen(false)}
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            Services
          </Link>
          <Link
            to="/rendez-vous"
            onClick={() => setIsOpen(false)}
            className="btn btn-ghost text-white hover:text-menthe hover:bg-white/20 transition-colors duration-300 rounded"
          >
            Rendez-vous
          </Link>
          <Link
            to="/connexion"
            onClick={() => setIsOpen(false)}
            className="btn btn-outline border-white text-white font-semibold px-5 py-2 rounded hover:bg-white hover:text-menthe transition-colors duration-300"
          >
            Connexion
          </Link>
        </nav>
      )}
    </header>
  );
}

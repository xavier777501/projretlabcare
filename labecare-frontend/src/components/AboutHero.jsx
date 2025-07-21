import { useEffect } from "react";
import { Link } from "react-router-dom";  // <-- Ajouté ici
import AOS from "aos";

export default function AboutHero() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section
      className="relative bg-primary text-white min-h-[60vh] flex items-center justify-center px-6 md:px-20 lg:px-32 overflow-hidden"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      {/* Fond avec image + overlay dégradé */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/about-hero-bg.jpg')" }}
        aria-hidden="true"
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/90"></div>

      {/* Contenu */}
      <div
        className="relative max-w-4xl text-center z-10 px-4"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
          À propos de Labecare
        </h1>
        <p className="text-lg md:text-2xl max-w-3xl mx-auto drop-shadow-md leading-relaxed mb-8">
          Découvrez notre mission, nos valeurs et l'équipe qui vous accompagne au quotidien pour simplifier vos soins à domicile.
        </p>

        {/* Bouton */}
        <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="300">
          <Link
            to="/connexion"
            className="bg-green-800 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded shadow-md transition-transform hover:scale-105"
          >
            Se connecter
          </Link>
        </div>
      </div>
    </section>
  );
}

import { useEffect } from "react";
import { Link } from "react-router-dom";  // <-- Ajout ici
import AOS from "aos";

export default function ServicesHero() {
  useEffect(() => {
    AOS.refresh(); // rafraîchit les animations au chargement
  }, []);

  return (
    <section
      className="relative min-h-[50vh] flex items-center justify-center text-center text-white px-6 py-20 transition-transform duration-700 hover:scale-[1.02] overflow-hidden"
      style={{
        backgroundImage: "url('/images/services-hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundAttachment: "fixed", // effet parallaxe léger
      }}
    >
      {/* Overlay foncé */}
      <div className="absolute inset-0 bg-black/60 z-0 backdrop-blur-sm"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-3xl" data-aos="fade-up" data-aos-duration="1000">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-primary-content drop-shadow-lg">
          Vos soins, chez vous, en toute confiance
        </h1>
        <p className="text-lg md:text-xl text-base-100 mb-8 drop-shadow-md">
          Découvrez nos services médicaux à domicile et les analyses disponibles à la demande.
        </p>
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

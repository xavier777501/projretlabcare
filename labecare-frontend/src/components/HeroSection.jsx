import { useEffect } from "react";
import AOS from "aos";

export default function HeroSection() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section
      className="relative min-h-[60vh] flex flex-col items-center justify-center text-center text-white px-6 py-20 transition-transform duration-700 hover:scale-[1.02] overflow-hidden"
      style={{
        backgroundImage: "url('/images/home-hero.jpg')", // adapte avec ton image d’accueil
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay foncé avec léger flou */}
      <div className="absolute inset-0 bg-black/60 z-0 backdrop-blur-sm"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-3xl" data-aos="fade-up" data-aos-duration="1000">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
          Vos soins, là où vous êtes
        </h1>
        <p className="text-lg md:text-xl text-base-100 mb-8 drop-shadow-md">
          Réservez un prélèvement à domicile en quelques clics avec Labecare.
        </p>
        <a
          href="/rendez-vous"
          className="inline-block bg-emerald-500 hover:bg-emerald-600 transition-colors duration-300 text-white font-semibold px-8 py-3 rounded-lg shadow-lg"
          data-aos="zoom-in"
          data-aos-delay="500"
        >
          Prendre un rendez-vous
        </a>
      </div>
    </section>
  );
}

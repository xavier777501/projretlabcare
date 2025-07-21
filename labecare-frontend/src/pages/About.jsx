import { Link } from "react-router-dom";
import AboutHero from "../components/AboutHero";

export default function About() {
  const team = [
    {
      name: "Odile Tchalla",
      role: "Fondatrice & CEO",
      photo: "/images/odile.jpg",
    },
    {
      name: "Jean Dac",
      role: "Responsable Technique",
      photo: "/images/jean.jpg",
    },
    {
      name: "Sophie Martin",
      role: "Chargée de Relation Client",
      photo: "/images/sophie.jpg",
    },
  ];

  return (
    <>
      <AboutHero />

      <section className="bg-base-100 min-h-screen py-16 px-6 md:px-20 lg:px-32">
        <h1 className="text-4xl font-extrabold text-primary mb-8 text-center">
          À propos de Labecare
        </h1>

        <div className="max-w-4xl mx-auto space-y-8 text-gray-700 text-lg leading-relaxed">
          <p>
            Labecare est une plateforme innovante dédiée à la simplification de vos soins médicaux à domicile.
            Notre mission est de vous offrir un accès rapide, sécurisé et confortable à des prélèvements et analyses médicales, sans avoir à vous déplacer.
          </p>

          <p>
            Fondée par des professionnels passionnés de santé et de technologie, Labecare allie expertise médicale et solutions numériques modernes
            pour vous accompagner dans le suivi de votre santé, partout et à tout moment.
          </p>

          <blockquote className="border-l-4 border-primary pl-6 italic text-gray-600 my-8 max-w-3xl mx-auto">
            "La santé n’est pas seulement l’absence de maladie, mais un état complet de bien-être physique, mental et social."
            <br />— Organisation mondiale de la santé
          </blockquote>

          <p>
            Nous travaillons avec des techniciens de laboratoire qualifiés et expérimentés qui se déplacent chez vous pour réaliser vos prélèvements dans le respect des normes sanitaires les plus strictes.
          </p>

          <p>
            Grâce à notre interface simple et sécurisée, vous pouvez prendre rendez-vous en ligne, recevoir vos résultats rapidement et bénéficier d’un suivi personnalisé.
            Votre santé est notre priorité.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-12 mb-4">Nos valeurs</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Confiance :</strong> Respect et confidentialité des données médicales.</li>
            <li><strong>Accessibilité :</strong> Faciliter l’accès aux soins pour tous, partout.</li>
            <li><strong>Qualité :</strong> Des professionnels compétents et des prestations rigoureuses.</li>
            <li><strong>Innovation :</strong> Utilisation des technologies pour améliorer l’expérience patient.</li>
            <li><strong>Proximité :</strong> Une équipe à votre écoute et disponible.</li>
          </ul>
        </div>

        <section className="mt-16 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Notre équipe</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {team.map(({ name, role, photo }) => (
              <div
                key={name}
                className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center"
              >
                <img
                  src={photo}
                  alt={name}
                  className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-primary"
                />
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="text-gray-600">{role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bouton de contact à la fin */}
      <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="300">
  <Link
    to="/connexion"
    className="bg-green-800 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded shadow-md transition-transform hover:scale-105"
  >
    Se connecter
  </Link>
</div>

      </section>
    </>
  );
}

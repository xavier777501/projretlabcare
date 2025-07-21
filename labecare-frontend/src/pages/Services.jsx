import {
  CalendarCheck,
  Syringe,
  Stethoscope,
  Baby,
  ShieldCheck,
  Headset,
} from "lucide-react";
import { Link } from "react-router-dom";
import ServicesHero from "../components/ServicesHero";

export default function Services() {
  const services = [
    {
      icon: <Syringe className="w-8 h-8 text-primary" />,
      title: "Prélèvements sanguins",
      description:
        "Prises de sang classiques ou spécifiques réalisées à domicile.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Tests rapides",
      description:
        "Dépistages COVID, VIH, glycémie, avec résultats en 30 minutes.",
    },
    {
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      title: "Suivi des patients chroniques",
      description: "Suivi régulier à domicile pour diabète, tension, etc.",
    },
    {
      icon: <Baby className="w-8 h-8 text-primary" />,
      title: "Prélèvements enfants & seniors",
      description:
        "Interventions adaptées pour les plus jeunes et les aînés.",
    },
    {
      icon: <CalendarCheck className="w-8 h-8 text-primary" />,
      title: "Résultats en ligne sécurisés",
      description:
        "Consultation rapide et confidentielle depuis votre espace personnel.",
    },
    {
      icon: <Headset className="w-8 h-8 text-primary" />,
      title: "Service client & urgences",
      description:
        "Assistance 7j/7 pour toutes vos demandes urgentes ou suivis.",
    },
  ];

  const analyses = [
    {
      emoji: "🧪",
      title: "Biologie standard",
      items: [
        "Numération formule sanguine (NFS)",
        "Glycémie à jeun",
        "Bilan rénal (urée, créatinine)",
        "Bilan lipidique (cholestérol, triglycérides)",
      ],
    },
    {
      emoji: "🔍",
      title: "Dépistages ciblés",
      items: [
        "VIH, Hépatites B et C",
        "Paludisme, typhoïde",
        "COVID-19 (RT-PCR ou test antigénique)",
        "Tests de grossesse et IST",
      ],
    },
    {
      emoji: "📋",
      title: "Suivi des maladies chroniques",
      items: [
        "Hémoglobine glyquée (HbA1c)",
        "Créatinine, clairance rénale",
        "Suivi thyroïdien (TSH, T3, T4)",
        "Protéinurie et micro-albuminurie",
      ],
    },
    {
      emoji: "🧬",
      title: "Examens spécialisés",
      items: [
        "Groupage sanguin ABO-Rh",
        "Électrophorèse des protéines",
        "Dosage des vitamines (D, B12)",
        "Bilan hormonal (œstrogènes, progestérone, etc.)",
      ],
    },
  ];

  return (
    <div className="bg-base-100 text-base-content">
      <ServicesHero />

      <div className="p-10">
        {/* Services principaux */}
        <h2
          className="text-3xl font-bold text-primary mb-4 text-center"
          data-aos="fade-down"
        >
          Nos Services à Domicile
        </h2>
        <p
          className="text-lg text-center mb-10 max-w-3xl mx-auto"
          data-aos="fade-up"
        >
          Labecare vous propose des prestations médicales à domicile avec
          humanité, précision et professionnalisme.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card bg-base-200 shadow-md p-6 space-y-4 rounded-lg cursor-pointer hover:scale-105 hover:shadow-lg transition-transform duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div>{service.icon}</div>
              <h3 className="text-xl font-semibold text-primary">{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center" data-aos="zoom-in" data-aos-delay={700}>
          <Link
            to="/contact"
            className="btn btn-primary btn-lg bg-emerald-500 hover:bg-emerald-600 border-0 text-white font-bold transition-colors duration-300"
          >
            Contactez-nous
          </Link>
        </div>

        {/* Gammes d’analyses */}
        <section className="mt-20">
          <h2
            className="text-3xl font-bold text-primary mb-6 text-center"
            data-aos="fade-down"
          >
            Nos gammes d'analyses médicales
          </h2>
          <p
            className="text-lg mb-10 text-center max-w-2xl mx-auto"
            data-aos="fade-up"
          >
            Découvrez les types d’analyses réalisables chez vous par nos professionnels.
          </p>

          <div className="flex flex-col space-y-8">
            {analyses
              .reduce((rows, item, index) => {
                if (index % 2 === 0) rows.push([item]);
                else rows[rows.length - 1].push(item);
                return rows;
              }, [])
              .map((pair, rowIndex) => (
                <div
                  key={rowIndex}
                  className="flex flex-col md:flex-row md:space-x-8 space-y-6 md:space-y-0"
                  data-aos="fade-up"
                  data-aos-delay={rowIndex * 150}
                >
                  {pair.map((cat, idx) => (
                    <div
                      key={idx}
                      className="flex-1 bg-base-200 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                      <h3 className="text-xl font-semibold text-primary mb-2">
                        {cat.emoji} {cat.title}
                      </h3>
                      <ul className="list-disc list-inside space-y-1">
                        {cat.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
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

      </div>
    </div>
  );
}

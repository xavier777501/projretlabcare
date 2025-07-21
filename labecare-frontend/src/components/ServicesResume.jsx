export default function ServicesResume() {
  const services = [
    {
      title: "Prélèvements sanguins",
      description: "Hémogramme, glycémie, cholestérol… réalisés à domicile en toute sécurité.",
      image: "/images/prelevement-sanguin.jpg",
    },
    {
      title: "Analyses urinaires",
      description: "Tests de grossesse, ECBU, recherche de protéines ou glucose.",
      image: "/images/urines-test.jpg",
    },
    {
      title: "Tests rapides",
      description: "COVID-19, VIH, paludisme… Résultats disponibles en quelques minutes.",
      image: "/images/test-rapide.jpg",
    },
    {
      title: "Bilan complet",
      description: "Suivi de santé général avec panels biochimiques et hormonaux.",
      image: "/images/bilan-complet.jpg",
    },
    {
      title: "Examens parasitologiques",
      description: "Recherche de parasites dans les selles, sang ou autres fluides.",
      image: "/images/parasitologie.jpg",
    },
    {
      title: "Suivi personnalisé",
      description: "Accès à l’historique, rappels de rendez-vous, conseils adaptés.",
      image: "/images/suivi.jpg",
    },
  ];

  return (
    <section className="p-10 bg-base-100">
      {/* ➤ Présentation de Labecare */}
      <div className="max-w-4xl mx-auto mb-12 text-center">
        <h2 className="text-3xl font-bold text-primary mb-4">Bienvenue chez Labecare</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          <strong>Labecare</strong> est un service de prélèvements médicaux à domicile conçu pour
          vous offrir plus de confort et de flexibilité. Réservez en ligne et bénéficiez d’un suivi
          de qualité sans vous déplacer. Notre équipe de professionnels est prête à intervenir là
          où vous êtes.
        </p>
      </div>

      {/* ➤ Résumé des services */}
      <h2 className="text-3xl font-bold text-primary mb-10 text-center">Résumé des services</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="card group bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold text-primary mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

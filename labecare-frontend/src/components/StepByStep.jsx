export default function StepByStep() {
  const steps = [
    {
      id: 1,
      title: "Réservation",
      description: "Choisissez une date et un créneau horaire qui vous conviennent.",
      image: "/images/reservation.jpg",
    },
    {
      id: 2,
      title: "Confirmation",
      description: "Recevez une confirmation immédiate par SMS ou email.",
      image: "/images/confirmation.jpg",
    },
    {
      id: 3,
      title: "Prélèvement",
      description: "Un professionnel de santé se déplace à votre domicile.",
      image: "/images/prelevement.jpg",
    },
    {
      id: 4,
      title: "Résultats",
      description: "Recevez vos résultats en ligne ou par courriel en toute confidentialité.",
      image: "/images/resultats.jpg",
    },
  ];

  return (
    <section className="p-10 bg-white">
      <h2 className="text-3xl font-bold text-primary mb-10 text-center">
        Comment ça marche ?
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div
            key={step.id}
            className="card group bg-base-100 shadow-md rounded-lg overflow-hidden transition duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="overflow-hidden">
              <img
                src={step.image}
                alt={step.title}
                className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold text-primary mb-2">{step.title}</h3>
              <p className="text-gray-700">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      text: "Service rapide et très professionnel. Je recommande vivement !",
      author: "Claire D.",
      image: "/images/claire.jpg",
      alt: "Portrait de Claire",
    },
    {
      id: 2,
      text: "Grâce à Labecare, j’ai évité de longs déplacements en ville.",
      author: "Karim A.",
      image: "/images/karim.jpg",
      alt: "Portrait de Karim",
    },
  ];

  return (
    <section className="bg-base-100 p-10">
      <h2 className="text-3xl font-bold text-primary mb-10 text-center">
        Témoignages
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {testimonials.map(({ id, text, author, image, alt }) => (
          <div
            key={id}
            className="bg-base-200 p-6 rounded-lg shadow-md flex flex-col items-center text-center transition-transform duration-300 hover:scale-[1.03]"
          >
            <img
              src={image}
              alt={alt}
              className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-primary"
            />
            <p className="text-gray-700 italic">"{text}"</p>
            <p className="mt-4 font-semibold text-primary">– {author}</p>
          </div>
        ))}
      </div>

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
  );
}

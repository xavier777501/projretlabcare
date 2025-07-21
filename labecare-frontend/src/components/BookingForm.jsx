import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

export default function PrendreRdv() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    date: "",
    heure: "",
    message: "",
    fichier: null,
  });
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "fichier") {
      setFormData({ ...formData, fichier: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const now = new Date();
    const selectedDateTime = new Date(`${formData.date}T${formData.heure}`);
    if (selectedDateTime < now) {
      alert("La date/heure doit être ultérieure à maintenant.");
      return;
    }

    // 🚀 Simulation d’envoi (fichier non réellement traité ici)
    console.log("Formulaire soumis :", formData);

    setSuccess(true);
    setTimeout(() => navigate("/"), 3000);
  };

  return (
    <section className="min-h-screen bg-base-200 flex flex-col items-center justify-start py-10 px-4">
      {/* Hero */}
      <div
        className="w-full max-w-4xl bg-cover bg-center bg-no-repeat rounded-xl shadow-lg mb-10"
        style={{ backgroundImage: "url('/images/labo-hero.jpg')" }}
      >
        <div className="bg-black/60 rounded-xl p-10 text-white text-center" data-aos="fade-down">
          <h1 className="text-4xl font-bold mb-2">Prendre un Rendez-vous</h1>
          <p className="text-lg">
            Un professionnel se déplace chez vous pour le prélèvement. Gagnez du temps !
          </p>
        </div>
      </div>

      {/* Formulaire */}
      <div
        className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8 md:p-10 space-y-6"
        data-aos="fade-up"
      >
        {success && (
          <div className="alert alert-success shadow-md">
            <span>✅ Demande envoyée. Redirection en cours...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nom */}
          <input
            type="text"
            name="nom"
            className="input input-bordered input-primary w-full"
            placeholder="Nom complet (ex : Tchalla Odile)"
            value={formData.nom}
            onChange={handleChange}
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            className="input input-bordered input-primary w-full"
            placeholder="Adresse e-mail (ex : odile@example.com)"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Date et Heure */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="date"
              name="date"
              className="input input-bordered input-primary w-full"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="heure"
              className="input input-bordered input-primary w-full"
              value={formData.heure}
              onChange={handleChange}
              required
            />
          </div>

          {/* Bon d'examen */}
          <div>
            <label className="block mb-1 font-medium text-sm">
              Bon d’examen (facultatif)
            </label>
            <input
              type="file"
              name="fichier"
              accept=".pdf,.jpg,.png"
              className="file-input file-input-bordered file-input-primary w-full"
              onChange={handleChange}
            />
            <p className="text-xs text-gray-500 mt-1">Formats acceptés : PDF, JPG, PNG</p>
          </div>

          {/* Message */}
          <textarea
            name="message"
            className="textarea textarea-bordered textarea-primary w-full"
            placeholder="Message ou indication particulière (facultatif)"
            rows={4}
            value={formData.message}
            onChange={handleChange}
          />

          {/* Bouton */}
          <button type="submit" className="btn btn-primary w-full text-lg">
            Confirmer le rendez-vous
          </button>
        </form>
      </div>

      {/* Infos */}
      <div className="text-center mt-10 text-sm text-gray-500 space-y-1" data-aos="fade-up">
        <p>📍 Zones : Cotonou – Calavi – Porto-Novo</p>
        <p>🕒 Lundi à Samedi — 07h à 18h</p>
        <p>📞 Assistance : +229 xx xx xx xx | contact@labecare.com</p>
      </div>
    </section>
  );
}

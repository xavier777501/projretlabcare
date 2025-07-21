import { useState } from "react";
import { FiMail, FiLock } from "react-icons/fi";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form
      className="space-y-6 p-6 bg-base-200 rounded-lg shadow-lg"
      data-aos="fade-up"
      data-aos-delay="200"
      onSubmit={(e) => {
        e.preventDefault();
        alert(`Connexion avec\nEmail: ${email}\nMot de passe: ${password}`);
        // ici tu gères l’envoi vers backend
      }}
    >
      {/* Email */}
      <div className="relative">
        <FiMail className="absolute top-1/2 left-3 -translate-y-1/2 text-primary text-xl" />
        <input
          type="email"
          id="email"
          placeholder=" "
          className="peer input input-bordered w-full pl-10"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="username"
        />
        <label
          htmlFor="email"
          className="absolute left-10 top-1/2 -translate-y-1/2 text-gray-500 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary transition-all cursor-text"
        >
          Adresse email
        </label>
      </div>

      {/* Password */}
      <div className="relative">
        <FiLock className="absolute top-1/2 left-3 -translate-y-1/2 text-primary text-xl" />
        <input
          type="password"
          id="password"
          placeholder=" "
          className="peer input input-bordered w-full pl-10"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        <label
          htmlFor="password"
          className="absolute left-10 top-1/2 -translate-y-1/2 text-gray-500 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary transition-all cursor-text"
        >
          Mot de passe
        </label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="btn btn-primary w-full text-lg font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
      >
        Se connecter
      </button>
    </form>
  );
}

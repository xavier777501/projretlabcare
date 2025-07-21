import RegisterForm from "../components/RegisterForm";
import CallToAction from "../components/CallToAction";

export default function Register() {
  return (
    <div className="p-10 max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-6">Inscription</h2>
      <RegisterForm />
      <CallToAction label="Déjà inscrit ? Connexion" to="/connexion" />
    </div>
  );
}

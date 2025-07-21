import LoginForm from "../components/LoginForm";
import CallToAction from "../components/CallToAction";

export default function Login() {
  return (
    <div className="p-10 max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-6">Connexion</h2>
      <LoginForm />
      <CallToAction label="Créer un compte" to="/inscription" />
    </div>
  );
}

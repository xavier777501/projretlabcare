import { Link } from "react-router-dom";

export default function CallToAction({ label, to }) {
  return (
    <div className="mt-6 text-center">
      <Link
        to={to}
        className="text-primary font-semibold hover:underline"
      >
        {label}
      </Link>
    </div>
  );
}

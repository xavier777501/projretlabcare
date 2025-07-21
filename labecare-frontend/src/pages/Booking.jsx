import BookingForm from "../components/BookingForm";

export default function Booking() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold text-primary mb-4">Prendre un Rendez-vous</h2>
      <BookingForm />
    </div>
  );
}
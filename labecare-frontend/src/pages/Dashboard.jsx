export default function Dashboard() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold text-primary mb-4">Tableau de bord</h2>
      <p className="text-lg">Bienvenue sur votre espace personnel. Gérez vos rendez-vous, suivez vos prélèvements et mettez à jour votre profil.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="card bg-base-100 p-4 shadow">
          <h3 className="font-semibold text-lg mb-2">Mes rendez-vous</h3>
          <p>Consultez et gérez vos rendez-vous programmés.</p>
        </div>
        <div className="card bg-base-100 p-4 shadow">
          <h3 className="font-semibold text-lg mb-2">Historique des prélèvements</h3>
          <p>Accédez à vos résultats précédents et leur statut.</p>
        </div>
      </div>
    </div>
  );
}

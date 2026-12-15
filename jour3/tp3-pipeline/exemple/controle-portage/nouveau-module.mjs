// Le module réécrit. Dans l'exemple : 5 % à partir de 100, 15 % pour un client fidèle, arrondi au centime.
export default function calculerRemise({ montant, fidele }) {
  const taux = fidele ? 0.15 : montant >= 100 ? 0.05 : 0;
  const remise = Math.round(montant * taux * 100) / 100;
  return { remise, net: Math.round((montant - remise) * 100) / 100 };
}

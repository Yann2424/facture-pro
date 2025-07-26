import { useState } from 'react';

function App() {
  const [clientEntreprise, setClientEntreprise] = useState([]);
  const [articles, setArticles] = useState([]);
  const [tva, setTva] = useState('');
  const [ristourne, setRistourne] = useState('');
  const [reduction, setReduction] = useState('');

  const formClientEntreprise = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    
    const newClient = {
    nomClient: data.get('nomClient'),
    adresseClient: data.get('adresseClient'),
    email: data.get('email'),
    nomEntreprise: data.get('nomEntreprise'),
    adresseEntreprise: data.get('adresseEntreprise'),
    siret: data.get('siret'),
  };

  setClientEntreprise([...clientEntreprise, newClient]);
  e.target.reset();
  };

  const soumission = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const newArticle = {
      nom: data.get('nom'),
      qte: parseFloat(data.get('qte')),
      pu: parseFloat(data.get('pu')),
    };
    setArticles([...articles, newArticle]);
    e.target.reset();
  };

  // Calculs
  
  const sousTotal = articles.reduce((total, art) => total + art.qte * art.pu, 0);
  const montantRistourne = (sousTotal * ristourne) / 100;
  const apresRistourne = sousTotal - montantRistourne;
  const apresReduction = apresRistourne - reduction;
  const montantTVA = (sousTotal * tva) / 100;
  const totalFinal = apresReduction + montantTVA;
  
  

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center"> Facture complète</h1>

      {/* Formulaire client / entreprise */}
      <form onSubmit={formClientEntreprise} className="grid grid-cols-2 gap-4 bg-white p-6 rounded shadow mb-8">
        <h2 className="col-span-2 text-xl font-semibold mb-2">Infos Client & Entreprise</h2>

        <input type="text" name="nomClient" placeholder="Nom du client" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        <input type="text" name="adresseClient" placeholder="Adresse du client" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        <input type="email" name="email" placeholder="Email du client" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        <input type="text" name="nomEntreprise" placeholder="Nom de l'entreprise" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        <input type="text" name="adresseEntreprise" placeholder="Adresse de l'entreprise" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        <input type="text" name="siret" placeholder="SIRET" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />

        <button type="submit" className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Valider les infos</button>
      </form>

      {/**affichage des informations du Formulaire client / entreprise */}
      {clientEntreprise.length > 0 && (
      <div className="space-y-4 mb-8">
        <h2 className="text-xl font-bold">  clients & entreprises </h2>
        {clientEntreprise.map((client, ) => (
          <div key={client} className="bg-gray-50 p-4 rounded shadow">
            <h3 className="font-semibold"> Client </h3>
            <p><strong>Nom :</strong> {client.nomClient}</p>
            <p><strong>Adresse :</strong> {client.adresseClient}</p>
            <p><strong>Email :</strong> {client.email}</p>
            <h4 className="font-semibold mt-2"> Entreprise</h4>
            <p><strong>Nom :</strong> {client.nomEntreprise}</p>
            <p><strong>Adresse :</strong> {client.adresseEntreprise}</p>
            <p><strong>SIRET :</strong> {client.siret}</p>
          </div>
        ))}
      </div>
    )}

      {/* Formulaire articles */}
      <form onSubmit={soumission} className="bg-white p-6 rounded shadow mb-8 grid grid-cols-4 gap-4">
        <h2 className="col-span-4 text-xl font-semibold mb-2">Ajouter un article</h2>

        <input type="text" name="nom" placeholder="Nom de l'article" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        <input type="number" name="qte" placeholder="Quantité" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        <input type="number" name="pu" placeholder="Prix unitaire (fcfa)" required className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />

        <button type="submit" className="col-span-1 bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Ajouter
        </button>
      </form>

      {/* Paramètres TVA / remises */}
      <div className="bg-white p-6 rounded shadow mb-8 grid grid-cols-3 gap-4">
        <label className="flex flex-col">
          <span className="font-semibold">TVA (%)</span>
          <input type="number" value={tva} onChange={(e) => setTva(parseInt(e.target.value))} className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        </label>
        <label className="flex flex-col">
          <span className="font-semibold">Ristourne (%)</span>
          <input type="number" value={ristourne} onChange={(e) => setRistourne(parseInt(e.target.value))} className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        </label>
        <label className="flex flex-col">
          <span className="font-semibold">Réduction fixe fcfa</span>
          <input type="number" value={reduction} onChange={(e) => setReduction(parseInt(e.target.value))} className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
        </label>
      </div>

      {/* Tableau des articles */}
      {articles.length > 0 && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <h2 className="text-xl font-semibold mb-4"> Articles</h2>
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                
                <th className="border px-4 py-2">Article</th>
                <th className="border px-4 py-2">Quantité</th>
                <th className="border px-4 py-2">Prix unitaire</th>
                <th className="border px-4 py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((art, ) => (
                <tr key={art}>
                  
                  <td className="border px-4 py-2">{art.nom}</td>
                  <td className="border px-4 py-2 text-center">{art.qte}</td>
                  <td className="border px-4 py-2 text-right">{art.pu} fcfa</td>
                  <td className="border px-4 py-2 text-right">{(art.qte * art.pu)} fcfa</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Résumé facture */}
      {articles.length > 0 && (
        <div className="bg-gray-50 p-6 rounded shadow space-y-2">
          <h2 className="text-xl font-semibold mb-2"> Résumé de la facture</h2>
          <p>Sous-total  : <span className="font-semibold">{sousTotal} fcfa</span></p>
          <p>Ristourne ({ristourne}%) : - {montantRistourne} fcfa</p>
          <p>Réduction : - {reduction} fcfa</p>
          <p>TVA ({tva}%) : + {montantTVA} fcfa</p>
          <hr />
          <p className="text-lg font-bold"> Total à payer : {totalFinal} fcfa</p>
        </div>
      )}

      
    </div>
  );
}

export default App;

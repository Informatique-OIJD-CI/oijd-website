import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Champ, champClasse, Bouton, Erreur, dateFr } from '../components/Page.jsx';

const etapes = [
  ['RECUE', 'Reçue'],
  ['EN_ETUDE', "En cours d'étude"],
  ['ACCEPTEE', 'Acceptée'],
  ['PAYEE', 'Adhésion réglée'],
];

/** Suivi de dossier (GET /api/candidatures/{numero}?email=). */
export default function Suivi() {
  const [params] = useSearchParams();
  const [numero, setNumero] = useState(params.get('numero') ?? '');
  const [email, setEmail] = useState('');
  const [res, setRes] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [charge, setCharge] = useState(false);

  useEffect(() => { setRes(null); }, [numero, email]);

  const chercher = async (e) => {
    e.preventDefault();
    setErreur(null);
    setCharge(true);
    try {
      setRes(await api.suivreDossier(numero.trim(), email.trim()));
    } catch (err) {
      setErreur(messageErreur(err));
    } finally {
      setCharge(false);
    }
  };

  const rang = res ? etapes.findIndex(([s]) => s === res.statut) : -1;

  return (
    <>
      <PageHeader surtitre="Candidature" titre="Suivre mon dossier" intro="Saisissez le numéro reçu au dépôt et l'e-mail utilisé dans votre candidature." />
      <PageCorps etroit>
        <form onSubmit={chercher} className="grid gap-5 rounded-[20px] bg-white p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-8">
          <Champ label="Numéro de dossier" nom="numero" requis>
            <input id="numero" required placeholder="OIJD-2026-XXXXXX" value={numero} onChange={(e) => setNumero(e.target.value)} className={`${champClasse} uppercase`} />
          </Champ>
          <Champ label="E-mail" nom="email-suivi" requis>
            <input id="email-suivi" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={champClasse} />
          </Champ>
          <Bouton type="submit" charge={charge} variante="sombre">Voir le statut</Bouton>
        </form>
        <Erreur message={erreur} />
        {res && (
          <section aria-live="polite" className="flex flex-col gap-5 rounded-[20px] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-[22px] font-bold">{res.libelle}</p>
              <p className="text-[13px] text-ecorce">Dossier {res.numero} · mis à jour le {dateFr(res.majLe)}</p>
            </div>
            {res.statut === 'REFUSEE' ? (
              <p className="text-[14px] text-ecorce">Votre candidature n'a pas été retenue cette fois. Vous pourrez en déposer une nouvelle lors d'un prochain recrutement.</p>
            ) : (
              <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-4">
                {etapes.map(([s, l], i) => (
                  <li key={s} className={`rounded-[12px] px-3 py-3 text-[13px] font-semibold ${i <= rang ? 'bg-flamme-texte text-white' : 'bg-[#F4EFEA] text-ecorce'}`}>
                    <span className="mr-1.5 tabular-nums">{i + 1}.</span>{l}
                  </li>
                ))}
              </ol>
            )}
            {res.statut === 'ACCEPTEE' && <p className="text-[14px] text-ecorce">Prochaine étape : le règlement de l'adhésion (15 000 FCFA). Vous recevrez ensuite un lien pour activer votre espace membre.</p>}
          </section>
        )}
      </PageCorps>
    </>
  );
}

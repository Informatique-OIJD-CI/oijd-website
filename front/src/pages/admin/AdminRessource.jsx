import { useState } from 'react';
import { api } from '../../lib/api.js';
import useCharger, { messageErreur } from '../../hooks/useCharger.js';
import { Champ, champClasse, Bouton, Erreur, Succes, Chargement } from '../../components/Page.jsx';
import { ressources } from './ressources.js';

/** Liste + formulaire de création et de modification pour un contenu (/api/admin/{cle}). */
export default function AdminRessource({ cle, token, surExpiration }) {
  const conf = ressources[cle];
  const { donnees, chargement, erreur, recharger } = useCharger(() => api.admin.lister(token, cle), [cle, token]);
  const [edition, setEdition] = useState(null); // { id, valeurs }
  const [etat, setEtat] = useState({});

  const gerer = (err) => {
    if (err.status === 401 || err.status === 403) surExpiration();
    setEtat({ erreur: messageErreur(err), champs: err.champs ?? {} });
  };

  const enregistrer = async (e) => {
    e.preventDefault();
    setEtat({ charge: true });
    try {
      const v = { ...edition.valeurs };
      conf.champs.forEach((c) => {
        if (c.type === 'number') v[c.nom] = v[c.nom] === '' ? 0 : Number(v[c.nom]);
        if (c.type === 'date' && v[c.nom] === '') v[c.nom] = null;
      });
      if (edition.id) await api.admin.modifier(token, cle, edition.id, v);
      else await api.admin.creer(token, cle, v);
      setEdition(null);
      setEtat({ ok: 'Enregistré.' });
      recharger();
    } catch (err) {
      gerer(err);
    }
  };

  const supprimer = async (x) => {
    if (!window.confirm(`Supprimer « ${conf.libelle(x)} » ? Cette action est définitive.`)) return;
    try {
      await api.admin.supprimer(token, cle, x.id);
      setEtat({ ok: 'Supprimé.' });
      recharger();
    } catch (err) {
      gerer(err);
    }
  };

  const envoyerImage = async (champ, fichier) => {
    if (!fichier) return;
    setEtat({ image: true });
    try {
      const rep = await api.admin.envoyerImage(token, champ.dossier, fichier);
      setEdition((ed) => ({ ...ed, valeurs: { ...ed.valeurs, [champ.nom]: rep.chemin }, apercus: { ...ed.apercus, [champ.nom]: rep.url } }));
      setEtat({});
    } catch (err) {
      gerer(err);
    }
  };

  const valeur = (nom) => edition.valeurs[nom];
  const fixer = (nom, v) => setEdition((ed) => ({ ...ed, valeurs: { ...ed.valeurs, [nom]: v } }));

  if (edition) {
    return (
      <form onSubmit={enregistrer} className="flex flex-col gap-5 rounded-[20px] bg-white p-6 sm:p-8">
        <h2 className="font-display text-[20px] font-bold">{edition.id ? 'Modifier' : 'Ajouter'} · {conf.titre}</h2>
        <Erreur message={etat.erreur} />
        <div className="grid gap-5 sm:grid-cols-2">
          {conf.champs.map((c) => {
            const id = `${cle}-${c.nom}`;
            const large = c.type === 'textarea' || c.type === 'lignes' || c.type === 'image';
            return (
              <div key={c.nom} className={large ? 'sm:col-span-2' : ''}>
                {c.type === 'checkbox' ? (
                  <label className="flex items-center gap-2.5 text-[14px] font-semibold">
                    <input type="checkbox" checked={!!valeur(c.nom)} onChange={(e) => fixer(c.nom, e.target.checked)} className="size-4 accent-[#006E12]" />
                    {c.label}
                  </label>
                ) : (
                  <Champ label={c.label} nom={id} requis={c.requis} aide={c.aide} erreur={etat.champs?.[c.nom]}>
                    {c.type === 'textarea' ? (
                      <textarea id={id} rows={c.lignes ?? 4} required={c.requis} value={valeur(c.nom) ?? ''} onChange={(e) => fixer(c.nom, e.target.value)} className={champClasse} />
                    ) : c.type === 'lignes' ? (
                      <textarea id={id} rows={4} value={(valeur(c.nom) ?? []).join('\n')} onChange={(e) => fixer(c.nom, e.target.value.split('\n').map((l) => l.trim()).filter(Boolean))} className={champClasse} />
                    ) : c.type === 'select' ? (
                      <select id={id} required={c.requis} value={valeur(c.nom) ?? ''} onChange={(e) => fixer(c.nom, e.target.value)} className={champClasse}>
                        {c.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                    ) : c.type === 'image' ? (
                      <div className="flex flex-wrap items-center gap-4">
                        {(edition.apercus?.[c.nom] || valeur(c.nom)) && (
                          <img src={edition.apercus?.[c.nom] ?? (valeur(c.nom).startsWith('medias/') ? null : valeur(c.nom))} alt="" className="h-16 max-w-[160px] rounded-[8px] bg-papier object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        )}
                        <input id={id} type="file" accept="image/jpeg,image/png" onChange={(e) => envoyerImage(c, e.target.files?.[0])}
                          className="text-[13px] file:mr-3 file:rounded-[8px] file:border-0 file:bg-papier file:px-3 file:py-2 file:font-semibold" />
                        {etat.image && <span className="text-[13px] text-mousse">Envoi…</span>}
                        {valeur(c.nom) && <span className="w-full truncate text-[12px] text-mousse">{valeur(c.nom)}</span>}
                      </div>
                    ) : (
                      <input id={id} type={c.type ?? 'text'} step={c.pas} required={c.requis} value={valeur(c.nom) ?? ''} onChange={(e) => fixer(c.nom, e.target.value)} className={champClasse} />
                    )}
                  </Champ>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-3">
          <Bouton type="submit" charge={etat.charge}>Enregistrer</Bouton>
          <Bouton type="button" variante="contour" onClick={() => { setEdition(null); setEtat({}); }}>Annuler</Bouton>
        </div>
      </form>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-[20px] font-bold">{conf.titre}</h2>
        <Bouton type="button" variante="sombre" onClick={() => { setEtat({}); setEdition({ id: null, valeurs: { ...conf.vide, ordre: (donnees?.length ?? 0) + 1 } }); }}>Ajouter</Bouton>
      </div>
      {etat.ok && <Succes>{etat.ok}</Succes>}
      <Erreur message={etat.erreur ?? messageErreur(erreur)} onReessayer={erreur ? recharger : undefined} />
      {chargement && <Chargement />}
      {donnees && (
        <ul className="m-0 flex list-none flex-col divide-y divide-trait overflow-hidden rounded-[16px] bg-white p-0">
          {donnees.map((x, i) => (
            <li key={x.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{conf.libelle(x)}</p>
                <p className="truncate text-[12.5px] text-mousse">{conf.detail(x)}</p>
              </div>
              <button type="button" onClick={() => { setEtat({}); setEdition({ id: x.id, valeurs: conf.versFormulaire(x, i) }); }} className="rounded-[8px] px-3 py-1.5 text-[13px] font-bold text-feuille-texte hover:bg-papier">Modifier</button>
              <button type="button" onClick={() => supprimer(x)} className="rounded-[8px] px-3 py-1.5 text-[13px] font-bold text-[#B23A0E] hover:bg-[#FFF3EC]">Supprimer</button>
            </li>
          ))}
          {donnees.length === 0 && <li className="px-5 py-6 text-[14px] text-mousse">Aucun élément.</li>}
        </ul>
      )}
    </div>
  );
}

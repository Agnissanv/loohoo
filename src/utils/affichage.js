// Petites mises en forme partagées par les sections du site officiel (en français ou en anglais selon la langue choisie).
import { langueActive } from '../i18n/langueActive.js';

const anglais = () => langueActive() === 'en';

// Nom du pays dans la langue choisie (le nom français vient de la base ; l'anglais est donné par le navigateur)
function nomPays(p) {
  if (anglais() && p.code) {
    try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(p.code).replace('’', "'"); } catch { /* navigateur ancien */ }
  }
  return p.nom;
}

// « A », « A et B », « A, B et C » (« A, B and C » en anglais)
export const enumerer = (mots) => mots.reduce((texte, mot, i) => (i === 0 ? mot : `${texte}${i === mots.length - 1 ? (anglais() ? ' and ' : ' et ') : ', '}${mot}`), '');

// « Côte d'Ivoire, bientôt Sénégal et Cameroun » (repli : Côte d'Ivoire seule)
export function lignePays(pays) {
  const ouverts = pays?.ouverts?.length ? pays.ouverts.map(nomPays) : ["Côte d'Ivoire"];
  const bientot = pays?.bientot?.map(nomPays) || [];
  return `${enumerer(ouverts)}${bientot.length ? `, ${anglais() ? 'soon' : 'bientôt'} ${enumerer(bientot)}` : ''}`;
}

// Réponse de la FAQ : « LOOHOO est ouvert en Côte d'Ivoire et arrive bientôt au Sénégal et au Cameroun. »
export function phrasePays(pays) {
  if (anglais()) {
    const ouverts = pays?.ouverts?.length ? pays.ouverts.map(nomPays) : ["Côte d'Ivoire"];
    const bientot = pays?.bientot?.map(nomPays) || [];
    return `LOOHOO is open in ${enumerer(ouverts)}${bientot.length ? ` and coming soon to ${enumerer(bientot)}` : ''}. `
      + 'Other African countries will follow: the platform is ready for them.';
  }
  const ouverts = pays?.ouverts?.length ? pays.ouverts.map((p) => p.dans) : ["en Côte d'Ivoire"];
  const bientot = pays?.bientot?.map((p) => p.dans) || [];
  return `LOOHOO est ouvert ${enumerer(ouverts)}${bientot.length ? ` et arrive bientôt ${enumerer(bientot)}` : ''}. `
    + "Les autres pays d'Afrique suivront : la plateforme est prête à les accueillir.";
}

// « 7 000 » ou « 7,000 »
export const nombre = (n) => (Number(n) || 0).toLocaleString(anglais() ? 'en-US' : 'fr-FR');

// « 7 000 F CFA »
export const prixCFA = (n) => `${nombre(Math.round(Number(n) || 0))} F CFA`;

// « il y a 5 min », « il y a 3 h », « il y a 2 j » (« 5 min ago »…)
export function ilYa(date) {
  const minutes = Math.max(1, Math.round((Date.now() - new Date(date).getTime()) / 60000));
  const heures = Math.round(minutes / 60);
  const jours = Math.round(heures / 24);
  if (anglais()) return minutes < 60 ? `${minutes} min ago` : heures < 24 ? `${heures} h ago` : `${jours} d ago`;
  if (minutes < 60) return `il y a ${minutes} min`;
  if (heures < 24) return `il y a ${heures} h`;
  return `il y a ${jours} j`;
}

// Version réduite d'une photo hébergée sur Supabase Storage : on ne télécharge que la largeur utile
export function urlReduite(url, largeur, qualite = 72) {
  if (!url || !url.includes('/storage/v1/object/public/')) return url;
  return `${url.replace('/storage/v1/object/public/', '/storage/v1/render/image/public/')}?width=${largeur}&quality=${qualite}`;
}

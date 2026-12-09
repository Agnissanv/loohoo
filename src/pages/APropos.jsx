import React, { useEffect } from 'react';
import { ArrowRight, Factory, Package, ShoppingBag, Store, Users, Warehouse } from 'lucide-react';
import { EMAIL_CONTACT, PHOTOS_A_PROPOS, SOCIETE, URL_ACHETER, URL_DEVENIR_FOURNISSEUR } from '../config.js';
import { BOUTIQUES } from '../data/boutiques.js';
import { useLangue } from '../i18n/Langue.jsx';

// « À propos » : la page de marque, d'après la maquette du client (déc 2026). Les photos viennent de PHOTOS_A_PROPOS (config.js) :
// tant qu'une photo n'est pas fournie, sa zone reste sans image.

const ACTEURS = [
  { icone: Factory, titre: 'Celui qui produit', texte: "Il fabrique ou il importe, mais il ne sait pas où sont ses acheteurs. Son stock dort." },
  { icone: Store, titre: 'Celui qui revend', texte: "Il cherche sa source sans connaître son nom, et finit par commander loin, puis attendre des semaines." },
  { icone: ShoppingBag, titre: 'Celui qui achète', texte: 'Il veut un bon produit, au juste prix, chez un commerçant sérieux. Mais à qui faire confiance ?' },
];

const PLACES = [
  { cle: 'atelier', icone: Factory, titre: 'Fabricant / entreprise', texte: 'Vos produits circulent dans toute l\'Afrique, grâce aux commerçants qui vous trouvent ici.', lien: 'Proposer mes produits', vers: URL_DEVENIR_FOURNISSEUR },
  { cle: 'entrepot', icone: Warehouse, titre: 'Grossiste / importateur', texte: 'Votre stock est enfin vu par ceux qui le cherchent déjà. Plus d\'acheteurs, qui reviennent.', lien: 'Proposer mes produits', vers: URL_DEVENIR_FOURNISSEUR },
  { cle: 'ecommercante', icone: Package, titre: 'Commerçant / e-commerçant', texte: 'Trouvez vos fournisseurs au vrai prix de gros, et ouvrez votre propre boutique en ligne.', lien: 'Voir les espaces', vers: '#espaces' },
  { cle: 'client', icone: Users, titre: 'Client', texte: 'Achetez dans des boutiques sérieuses, mieux approvisionnées, en toute confiance.', lien: 'Visiter les boutiques', vers: '#espaces' },
];

const PRINCIPES = [
  { titre: 'Confiance d\'abord', texte: 'Les fournisseurs sont vérifiés : documents, stock et local.' },
  { titre: 'Neutralité', texte: 'Chaque boutique est indépendante. LOOHOO fournit le marché, les commerçants vendent.' },
  { titre: 'Simplicité', texte: 'Tout se fait depuis un téléphone, en français et en FCFA. L\'inscription est gratuite.' },
  { titre: 'Pensé en Afrique', texte: 'Construit par des commerçants, pour des commerçants.' },
];

const HISTOIRE = [
  { quand: 'Il y a 6 ans', texte: 'Un e-commerçant galère à trouver ses fournisseurs et attend ses commandes pendant des semaines.' },
  { quand: '2026', texte: 'Naissance de LOOHOO à Bingerville, en Côte d\'Ivoire.' },
  { quand: 'Aujourd\'hui', texte: 'Le marché ouvre ses portes en Côte d\'Ivoire, avec ses premiers fournisseurs et ses premières boutiques.' },
];

function Photo({ src, alt = '' }) {
  return src ? <img className="ap-photo" src={src} alt={alt} loading="lazy" /> : null;
}

export default function APropos({ onOuvrirBientotDisponible }) {
  const { t, langue } = useLangue();
  useEffect(() => {
    const ancien = document.title;
    document.title = t('À propos — LOOHOO, le grand marché digital');
    return () => { document.title = ancien; };
  }, [t, langue]);

  const whatsapp = SOCIETE.whatsappAide.replace(/\D/g, '');
  const phare = BOUTIQUES[0];

  return (
    <>
      <section className="section ap-hero" aria-labelledby="ap-titre">
        <div className="container ap-hero-grille">
          <div>
            <span className="etiquette">{t('À propos de LOOHOO')}</span>
            <h1 id="ap-titre" className="section-titre">{t('Votre marché ouvert au monde.')}</h1>
            <p className="section-intro">
              {t("LOOHOO est le grand marché digital d'Afrique : un seul lieu où fabricants, fournisseurs, commerçants et clients se retrouvent pour acheter, vendre et grandir ensemble.")}
            </p>
            <div className="ap-boutons">
              <a className="btn btn-primary" href={URL_ACHETER}>{t('Entrer dans le marché')}</a>
              <a className="btn btn-contour" href="#places">{t('Trouver ma place')}</a>
            </div>
          </div>
          <Photo src={PHOTOS_A_PROPOS.marche} alt={t('Un marché animé qui se fond dans un écran de téléphone')} />
        </div>
      </section>

      <section className="ap-mission" aria-labelledby="ap-mission">
        <div className="container">
          <span className="etiquette">{t('Notre mission')}</span>
          <h2 id="ap-mission" className="ap-mission-texte">
            {t("Permettre à chaque commerçant africain de trouver, d'acheter et de vendre, plus vite et en confiance.")}
          </h2>
        </div>
      </section>

      <section className="section" aria-labelledby="ap-pourquoi">
        <div className="container">
          <span className="etiquette">{t('Pourquoi LOOHOO existe')}</span>
          <h2 id="ap-pourquoi" className="section-titre">{t('Tout le monde fait du commerce. Mais chacun cherche seul.')}</h2>
          <div className="ap-grille ap-grille-3">
            {ACTEURS.map((a) => (
              <div key={a.titre} className="carte ap-carte">
                <a.icone size={22} color="var(--loo-rouge)" aria-hidden="true" />
                <h3>{t(a.titre)}</h3>
                <p>{t(a.texte)}</p>
              </div>
            ))}
          </div>
          <p className="ap-conclusion">
            {t('Les réseaux sociaux sont faits pour se divertir. Les grandes plateformes internationales ont été pensées pour d\'autres marchés.')}
            {' '}<strong>{t('Il manquait un lieu dédié au commerce africain, où chacun trouve l\'autre.')}</strong>
          </p>
        </div>
      </section>

      <section className="section section-grise" aria-labelledby="ap-nom">
        <div className="container ap-nom">
          <img className="ap-logo" src="/logo.webp" alt="LOOHOO" width="120" height="120" />
          <div>
            <span className="etiquette">{t('Un nom, un symbole')}</span>
            <h2 id="ap-nom" className="section-titre">{t('En dan (yacouba), LOOHOO veut dire « marché ».')}</h2>
            <p className="section-intro">{t('Une racine culturelle, pas juste un nom de marque.')}</p>
            <p className="ap-texte">
              {t('Le symbole ∞ représente les échanges qui ne s\'arrêtent jamais. Le sourire, c\'est notre promesse : acheter et vendre doit rester simple et agréable, et chacun doit repartir satisfait.')}
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="places" aria-labelledby="ap-places">
        <div className="container">
          <span className="etiquette">{t('Un marché, chacun sa place')}</span>
          <h2 id="ap-places" className="section-titre">{t('LOOHOO est fait pour chacun de vous.')}</h2>
          <div className="ap-grille ap-grille-4">
            {PLACES.map((p) => (
              <div key={p.titre} className="carte ap-carte">
                <Photo src={PHOTOS_A_PROPOS[p.cle]} alt={t(p.titre)} />
                <p.icone size={22} color="var(--loo-rouge)" aria-hidden="true" />
                <h3>{t(p.titre)}</h3>
                <p>{t(p.texte)}</p>
                <a className="ap-lien" href={p.vers}>{t(p.lien)} <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
            ))}
          </div>
          <p className="ap-conclusion"><strong>{t('Sur un marché, on est souvent vendeur et acheteur à la fois.')}</strong></p>
        </div>
      </section>

      <section className="section section-grise" id="espaces" aria-labelledby="ap-espaces">
        <div className="container">
          <span className="etiquette">{t('Les espaces du marché')}</span>
          <h2 id="ap-espaces" className="section-titre">{t('Comme dans un vrai marché, chaque espace a son rôle.')}</h2>
          <div className="ap-grille ap-grille-3">
            <div className="carte ap-carte">
              <span className="badge-ouvert">{t('Ouvert')}</span>
              <h3>LOOHOO Fournisseurs</h3>
              <p>{t('Le quartier des grossistes. Trouvez des fournisseurs, grossistes et fabricants vérifiés, avec le vrai prix de gros affiché, sans attendre des semaines.')}</p>
              <a className="ap-lien" href={URL_ACHETER}>{t('Trouver un fournisseur')} <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="carte ap-carte">
              <span className="etiquette">{t('Boutiques')}</span>
              <h3>LOOHOO Boutiques</h3>
              <p>{t('Les boutiques du marché. Chacune est indépendante, avec son univers, son catalogue et son équipe.')}</p>
              {phare && (
                <div className="ap-phare">
                  <span className="etiquette">{t('Boutique phare')}</span>
                  <strong>{phare.nom}</strong>
                  <span>{t(phare.description)}</span>
                  <a className="ap-lien" href={`https://${phare.sousDomaine}`} target="_blank" rel="noreferrer">{t('Visiter')} {phare.nom} <ArrowRight size={15} aria-hidden="true" /></a>
                </div>
              )}
              <button type="button" className="ap-lien ap-lien-bouton" onClick={onOuvrirBientotDisponible}>{t('Ouvrir ma boutique')} <ArrowRight size={15} aria-hidden="true" /></button>
            </div>
            <div className="carte ap-carte">
              <span className="etiquette">{t('Services')}</span>
              <h3>{t('Au-delà du marché')}</h3>
              <p>{t('Pour les commerçants qui veulent aller plus loin.')}</p>
              <ul className="ap-liste">
                <li>{t('Formations au e-commerce')}</li>
                <li>{t('Solutions numériques pour le commerce')}</li>
                <li>{t('Accompagnement à la création de marques')}</li>
                <li>{t('Et bien d\'autres solutions pour faire grandir votre commerce')}</li>
              </ul>
              <a className="ap-lien" href={`mailto:${EMAIL_CONTACT}?subject=Services%20LOOHOO`}>{t('En parler avec nous')} <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ap-principes">
        <div className="container">
          <span className="etiquette">{t('Nos 4 principes')}</span>
          <h2 id="ap-principes" className="section-titre">{t('Ce qui guide chaque décision.')}</h2>
          <div className="ap-grille ap-grille-4">
            {PRINCIPES.map((p, i) => (
              <div key={p.titre} className="carte ap-carte">
                <span className="ap-numero">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t(p.titre)}</h3>
                <p>{t(p.texte)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-grise" aria-labelledby="ap-histoire">
        <div className="container">
          <span className="etiquette">{t('Notre histoire')}</span>
          <h2 id="ap-histoire" className="section-titre">{t('Du problème d\'un e-commerçant à un marché pour tous.')}</h2>
          <ol className="ap-histoire">
            {HISTOIRE.map((h) => (
              <li key={h.quand}>
                <strong>{t(h.quand)}</strong>
                <p>{t(h.texte)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="ap-fondateur">
        <div className="container ap-fondateur">
          <Photo src={PHOTOS_A_PROPOS.fondateur} alt={`Rodrigue Guedeu, ${t('fondateur de LOOHOO')}`} />
          <div>
            <span className="etiquette">{t('Le mot du fondateur')}</span>
            <blockquote id="ap-fondateur">
              {t('« À notre marché, il ne manque pas de produits. Il lui manque un endroit où se retrouver. LOOHOO est né de ce constat. »')}
            </blockquote>
            <p className="ap-signature"><strong>Rodrigue Guedeu</strong>, {t('fondateur de LOOHOO')}</p>
          </div>
        </div>
      </section>

      <section className="ap-final" aria-labelledby="ap-final">
        <div className="container">
          <h2 id="ap-final">{t('Le marché africain a enfin son lieu dédié. Votre place vous attend.')}</h2>
          <div className="ap-boutons ap-boutons-centre">
            <a className="btn ap-btn-blanc" href={URL_ACHETER}>{t('Entrer dans le marché')}</a>
            <a className="btn btn-outline" href={`mailto:${EMAIL_CONTACT}`}>{t('Nous contacter')}</a>
          </div>
        </div>
      </section>

      <section className="section section-grise" aria-labelledby="titre-qui">
        <div className="container">
          <h2 id="titre-qui" className="section-titre">{t('Qui est derrière LOOHOO')}</h2>
          <dl className="qui">
            {SOCIETE.nomLegal && <div><dt>{t('Société')}</dt><dd>{SOCIETE.nomLegal}</dd></div>}
            {SOCIETE.adresse && <div><dt>{t('Adresse')}</dt><dd>{SOCIETE.adresse}, Abidjan</dd></div>}
            {whatsapp && <div><dt>{t("WhatsApp d'aide")}</dt><dd><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">+{whatsapp}</a></dd></div>}
            <div><dt>{t('Contact')}</dt><dd><a href={`mailto:${EMAIL_CONTACT}`}>{EMAIL_CONTACT}</a></dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}

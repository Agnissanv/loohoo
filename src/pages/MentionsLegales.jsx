import React from 'react';
import { Link } from 'react-router-dom';
import PageLegale, { AC } from './PageLegale.jsx';
import { EMAIL_CONTACT, SOCIETE } from '../config.js';

export default function MentionsLegales() {
  return (
    <PageLegale titre="Mentions légales" dateMaj="9 décembre 2026">
      <h2>Éditeur du site</h2>
      <p>
        Le site looh-oo.com est édité par {SOCIETE.raisonSociale}, {SOCIETE.formeJuridique} au capital de {SOCIETE.capital} F CFA.
      </p>
      <ul>
        <li>Raison sociale : {SOCIETE.raisonSociale}</li>
        <li>Forme juridique et capital : {SOCIETE.formeJuridique}, au capital de {SOCIETE.capital} F CFA</li>
        <li>Siège social : {SOCIETE.adresse}, Abidjan – Côte d'Ivoire</li>
        <li>Numéro RCCM : {SOCIETE.rccm}</li>
        <li>Numéro de compte contribuable (NCC) : {SOCIETE.ncc}</li>
        <li>Téléphone : <a href={`tel:${SOCIETE.telephone.replace(/\s/g, '')}`}>{SOCIETE.telephone}</a></li>
        <li>E-mail : <a href={`mailto:${EMAIL_CONTACT}`}>{EMAIL_CONTACT}</a></li>
        <li>Directeur de la publication : {SOCIETE.directeur}</li>
      </ul>

      <h2>Activité</h2>
      <p>
        LOOHOO est une entreprise spécialisée dans le e-commerce et le commerce en général, la création
        de marques, les solutions numériques pour le commerce, la distribution et, plus largement, toute
        activité légale génératrice de revenus. Sa mission est d'aider les vendeurs à créer, gérer et faire
        grandir leur commerce dans un écosystème clé et connecté.
      </p>

      <h2>Conception et développement</h2>
      <p>
        Site conçu et développé par Code A-Z, agence de création de sites web et d'applications
        (<a href="https://www.agnissanisaac.com/" target="_blank" rel="noreferrer">agnissanisaac.com</a>).
      </p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis
        (<a href="https://vercel.com" target="_blank" rel="noreferrer">vercel.com</a>).
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Le nom LOOHOO, le logo, les visuels et les textes de ce site sont la propriété de LOOHOO. Toute
        reproduction, représentation ou réutilisation, totale ou partielle, sans autorisation écrite
        préalable est interdite. Les noms, images et descriptions des boutiques et des fournisseurs
        présentés sur ce site appartiennent à ceux qui les publient.
      </p>

      <h2>Responsabilité</h2>
      <p>
        LOOHOO s'efforce de fournir des informations exactes et à jour, sans pouvoir garantir l'absence
        d'erreur ou d'interruption du site. Les informations affichées sur les boutiques et les
        fournisseurs sont fournies par ceux-ci ; chacun reste responsable de ses offres, de ses ventes
        et de ses livraisons. Ce site contient des liens vers des sites tiers (dont les boutiques et la
        plateforme fournisseurs) sur lesquels LOOHOO n'exerce aucun contrôle.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des données personnelles est décrit dans notre{' '}
        <Link to="/confidentialite">politique de confidentialité</Link>. L'utilisation du site est
        encadrée par nos <Link to="/conditions">conditions d'utilisation</Link>.
      </p>

      <h2>Droit applicable</h2>
      <p>
        Le présent site et ses mentions légales sont soumis au droit ivoirien. En cas de litige, les
        tribunaux compétents d'Abidjan seront seuls compétents, sous réserve des règles impératives
        applicables. <AC>à faire confirmer par le client ou un juriste</AC>
      </p>
    </PageLegale>
  );
}
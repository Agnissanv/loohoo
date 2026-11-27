import React from 'react';
import { Link } from 'react-router-dom';
import { EMAIL_CONTACT, SOCIETE, URL_ACHETER, URL_CALCULATEUR, URL_DEVENIR_FOURNISSEUR } from '../config.js';
import { useLangue } from '../i18n/Langue.jsx';

// Pied de page : qui est derrière LOOHOO, puis trois colonnes de liens et les mentions légales
export default function Footer() {
  const { t } = useLangue();
  const lieu = [SOCIETE.nomLegal, SOCIETE.adresse && `${SOCIETE.adresse}, Abidjan`].filter(Boolean).join(' · ');
  const whatsapp = SOCIETE.whatsappAide.replace(/\D/g, '');

  return (
    <footer className="pied">
      <div className="container">
        <div className="pied-haut">
          <div className="pied-marque">
            <strong className="pied-nom">LOOHOO</strong>
            <p>{t("Le grand marché digital d'Afrique.")}</p>
            <p className="pied-signature">{t('Votre marché connecté au monde.')}</p>
            {(lieu || whatsapp) && (
              <p className="pied-societe">
                {lieu}{lieu && whatsapp && <br />}
                {whatsapp && <>WhatsApp : <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">+{whatsapp}</a></>}
              </p>
            )}
          </div>

          <nav className="pied-colonnes" aria-label={t('Plan du site')}>
            <div>
              <h2>LOOHOO</h2>
              <ul>
                <li><Link to="/a-propos">{t('À propos et mission')}</Link></li>
                <li><a href={`mailto:${EMAIL_CONTACT}?subject=Partenariat%20LOOHOO`}>{t('Partenariats et collaborations')}</a></li>
                <li><a href={`mailto:${EMAIL_CONTACT}`}>{t('Contact')}</a></li>
              </ul>
            </div>
            <div>
              <h2>{t('Acheteurs')}</h2>
              <ul>
                <li><a href={URL_ACHETER}>{t('Trouver un fournisseur')}</a></li>
                <li><Link to="/#comment">{t('Comment ça marche')}</Link></li>
                <li><Link to="/#faq">{t('Questions fréquentes')}</Link></li>
              </ul>
            </div>
            <div>
              <h2>{t('Fournisseurs')}</h2>
              <ul>
                <li><a href={URL_DEVENIR_FOURNISSEUR}>{t('Rejoindre le réseau de fournisseurs LOOHOO')}</a></li>
                <li><a href={URL_CALCULATEUR}>{t('Calculateur de marge')}</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="pied-bas">
          <span>© {new Date().getFullYear()} LOOHOO — {t('Tous droits réservés')}</span>
          <nav aria-label={t('Informations légales')}>
            <Link to="/mentions-legales">{t('Mentions légales')}</Link>
            <Link to="/confidentialite">{t('Confidentialité')}</Link>
            <Link to="/conditions">{t("Conditions d'utilisation")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

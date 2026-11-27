import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import BlocCommunaute from './components/BlocCommunaute.jsx';
import ModaleBientotDisponible from './components/ModaleBientotDisponible.jsx';
import Accueil from './pages/Accueil.jsx';
import MentionsLegales from './pages/MentionsLegales.jsx';
import Confidentialite from './pages/Confidentialite.jsx';
import Conditions from './pages/Conditions.jsx';
import APropos from './pages/APropos.jsx';
import { useApparitionAuDefilement } from './utils/useApparitionAuDefilement.js';
import { useLangue } from './i18n/Langue.jsx';

// Remonte en haut à chaque changement de page, ou va à l'ancre (#boutiques...) si l'adresse en contient une
function GestionDuScroll() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const cible = document.getElementById(hash.slice(1));
      if (cible) {
        cible.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return null;
}

function Introuvable() {
  const { t } = useLangue();
  return (
    <section className="section">
      <div className="container">
        <span className="etiquette">{t('Erreur 404')}</span>
        <h1 className="section-titre">{t("Cette page n'existe pas.")}</h1>
        <p className="section-intro">{t('Le lien est peut-être erroné, ou la page a été déplacée.')}</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          {t("Retour à l'accueil")}
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  const { t } = useLangue();
  const [modaleOuverte, setModaleOuverte] = useState(false);
  const { pathname } = useLocation();
  useApparitionAuDefilement(pathname);

  return (
    <div>
      <GestionDuScroll />
      <Header />

      <div key={pathname} className="loo-page">
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/a-propos" element={<APropos onOuvrirBientotDisponible={() => setModaleOuverte(true)} />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
        <Route path="/conditions" element={<Conditions />} />
        <Route path="*" element={<Introuvable />} />
      </Routes>
      </div>

      <BlocCommunaute />
      <Footer />

      {/* La fenêtre est à la racine, jamais dans le header (sinon elle reste coincée dans son empilement CSS) */}
      {modaleOuverte && (
        <ModaleBientotDisponible
          titre={t('Créez votre boutique en ligne')}
          description={t("La création de boutique en libre-service arrive bientôt sur LOOHOO. Laissez votre e-mail pour être averti dès l'ouverture.")}
          source="landing-vendeurs"
          onClose={() => setModaleOuverte(false)}
        />
      )}
    </div>
  );
}
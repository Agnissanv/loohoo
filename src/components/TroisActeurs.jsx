import React from 'react';
import { useLangue } from '../i18n/Langue.jsx';

const ACTEURS = [
  { nom: 'Fournisseurs', detail: 'Grossistes, fabricants, producteurs, importateurs' },
  { nom: 'Vendeurs', detail: 'E-commerçants et revendeurs' },
  { nom: 'Clients', detail: 'Ceux qui achètent pour eux' },
];

// « Un marché, trois acteurs » : LOOHOO au centre, chaque acteur relié au marché
export default function TroisActeurs() {
  const { t } = useLangue();
  return (
    <section className="section acteurs" aria-labelledby="titre-acteurs">
      <div className="container">
        <h2 id="titre-acteurs" className="section-titre acteurs-titre">{t('Un marché, trois acteurs.')}</h2>
        <div className="acteurs-schema">
          <div className="acteurs-centre">
            <strong>LOOHOO</strong>
            <span>{t('le marché qui connecte')}</span>
          </div>
          <ul className="acteurs-liste">
            {ACTEURS.map((a) => (
              <li key={a.nom}>
                <strong>{t(a.nom)}</strong>
                <span>{t(a.detail)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

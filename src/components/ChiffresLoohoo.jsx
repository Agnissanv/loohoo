import React, { useEffect, useState } from 'react';
import { recupererChiffresPublics } from '../api/fournisseurs.js';
import { nombre } from '../utils/affichage.js';
import { useLangue } from '../i18n/Langue.jsx';

// « LOOHOO aujourd'hui » : les mêmes chiffres que la plateforme fournisseurs, comptés dans la base (jamais saisis à la main)
export default function ChiffresLoohoo() {
  const { t } = useLangue();
  const [c, setC] = useState(null);
  useEffect(() => { recupererChiffresPublics().then(setC); }, []);
  if (!c) return null;
  const lignes = [
    [c.verifies, c.verifies > 1 ? t('fournisseurs vérifiés') : t('fournisseur vérifié')],
    [c.produits, c.produits > 1 ? t('produits publiés') : t('produit publié')],
    [c.pays, c.pays > 1 ? t('pays') : t('pays (un)')],
  ];
  return (
    <aside className="chiffres" aria-labelledby="titre-chiffres">
      <h2 id="titre-chiffres" className="chiffres-titre">{t("LOOHOO aujourd'hui")}</h2>
      <dl>
        {lignes.map(([n, l]) => (
          <div key={l}><dt>{l}</dt><dd>{nombre(n)}</dd></div>
        ))}
      </dl>
    </aside>
  );
}

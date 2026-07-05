// Composants de visualisation pour le tableau de bord (SVG/CSS, sans dépendance).

export function CarteStat({
  icone,
  valeur,
  libelle,
}: {
  icone: string;
  valeur: string | number;
  libelle: string;
}) {
  return (
    <div className="stat-carte">
      <div className="stat-icone">
        <i className={`fas ${icone}`}></i>
      </div>
      <div>
        <div className="stat-valeur">{valeur}</div>
        <div className="stat-libelle">{libelle}</div>
      </div>
    </div>
  );
}

export interface Barre {
  label: string;
  valeur: number;
  couleur: string;
}

export function GraphiqueBarres({
  donnees,
  suffixe = "",
}: {
  donnees: Barre[];
  suffixe?: string;
}) {
  const max = Math.max(1, ...donnees.map((d) => d.valeur));
  return (
    <div className="graph-barres">
      {donnees.map((d) => (
        <div key={d.label} className="graph-barre-ligne">
          <span className="graph-barre-label">{d.label}</span>
          <div className="graph-barre-piste">
            <div
              className="graph-barre-remplissage"
              style={{
                width: `${(d.valeur / max) * 100}%`,
                background: d.couleur,
              }}
            ></div>
          </div>
          <span className="graph-barre-valeur">
            {d.valeur.toLocaleString("fr-FR")}
            {suffixe}
          </span>
        </div>
      ))}
    </div>
  );
}

export function GraphiqueDonut({ donnees }: { donnees: Barre[] }) {
  const total = donnees.reduce((s, d) => s + d.valeur, 0) || 1;
  const rayon = 70;
  const circonference = 2 * Math.PI * rayon;
  let offset = 0;

  return (
    <div className="graph-donut">
      <svg viewBox="0 0 180 180" width="180" height="180">
        <g transform="rotate(-90 90 90)">
          {donnees.map((d) => {
            const portion = d.valeur / total;
            const longueur = portion * circonference;
            const cercle = (
              <circle
                key={d.label}
                cx="90"
                cy="90"
                r={rayon}
                fill="none"
                stroke={d.couleur}
                strokeWidth="26"
                strokeDasharray={`${longueur} ${circonference - longueur}`}
                strokeDashoffset={-offset}
              />
            );
            offset += longueur;
            return cercle;
          })}
        </g>
        <text x="90" y="86" textAnchor="middle" className="donut-total">
          {total.toLocaleString("fr-FR")}
        </text>
        <text x="90" y="104" textAnchor="middle" className="donut-sous">
          vues
        </text>
      </svg>
      <div className="graph-legende">
        {donnees.map((d) => (
          <div key={d.label} className="legende-item">
            <span className="legende-puce" style={{ background: d.couleur }}></span>
            {d.label}
            <span className="legende-val">
              {Math.round((d.valeur / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

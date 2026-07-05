const BREVES = [
  "ZLECAf : le commerce intra-africain poursuit sa progression",
  "Mobile money : l'Afrique conforte son avance mondiale",
  "Football : les centres de formation africains attirent les grands clubs",
  "Afrobeats : la musique africaine bat des records d'écoute dans le monde",
];

export default function BandeauUrgent() {
  // On duplique la liste pour un défilement continu et sans à-coup.
  const defile = [...BREVES, ...BREVES];
  return (
    <div className="bandeau-urgent">
      <div className="urgent-label">
        <i className="fas fa-bolt"></i> Urgent
      </div>
      <div className="urgent-piste">
        <div className="urgent-defile">
          {defile.map((texte, i) => (
            <span key={i}>{texte}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

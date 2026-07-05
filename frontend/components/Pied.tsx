import Link from "next/link";
import { RUBRIQUES_STATIQUES } from "@/lib/api";

export default function Pied() {
  return (
    <footer className="pied">
      <div className="conteneur">
        <div className="pied-grille">
          <div>
            <Link href="/" className="logo">
              AFRI<span className="vox">VOX</span>
            </Link>
            <p>
              Média d&apos;information indépendant, AFRIVOX couvre
              l&apos;actualité de l&apos;Afrique et du monde&nbsp;: politique,
              économie, sport, culture et technologie, avec rigueur et exigence.
            </p>
            <div className="reseaux">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="X (Twitter)"><i className="fab fa-x-twitter"></i></a>
              <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div>
            <h4>Rubriques</h4>
            <ul>
              {RUBRIQUES_STATIQUES.map((r) => (
                <li key={r.slug}>
                  <Link href={`/rubrique/${r.slug}`}>{r.libelle}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Le média</h4>
            <ul>
              <li><Link href="/a-propos">À propos</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/equipe">Notre équipe</Link></li>
              <li><Link href="/contact">Nous rejoindre</Link></li>
              <li><a href="/rss.xml" target="_blank" rel="noopener noreferrer">Flux RSS</a></li>
            </ul>
          </div>
          <div>
            <h4>Informations légales</h4>
            <ul>
              <li><Link href="/mentions-legales">Mentions légales</Link></li>
              <li><Link href="/politique-confidentialite">Politique de confidentialité</Link></li>
              <li><Link href="/politique-confidentialite">Gestion des cookies</Link></li>
            </ul>
          </div>
        </div>
        <div className="pied-bas">
          <span>© 2026 AFRIVOX — Tous droits réservés.</span>
          <span>
            <Link href="/mentions-legales">Mentions légales</Link> ·{" "}
            <Link href="/politique-confidentialite">Confidentialité</Link> ·{" "}
            <Link href="/contact">Contact</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

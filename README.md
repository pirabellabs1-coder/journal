# AFRIVOX — Média d'actualité (Afrique & International)

Site d'information de type France 24 / RFI, conçu pour la **monétisation Google AdSense**.
Architecture moderne en deux parties :

| Partie | Technologie | Rôle |
|--------|-------------|------|
| `frontend/` | **Next.js 16** (React, TypeScript, App Router) | Site public, rendu serveur (SSR/ISR) optimisé pour le SEO et AdSense |
| `backend/` | **Java 21 + Spring Boot 3** | API REST qui sert les articles, les rubriques et la recherche |

Le rendu côté serveur de Next.js est **essentiel** : il permet à Google d'indexer chaque
article (contenu présent dans le HTML), condition indispensable pour être accepté par AdSense
et bien se référencer.

---

## Prérequis

Déjà installés sur cette machine :

- **Node.js 24** et **npm** (frontend)
- **JDK 21** — `C:\Program Files\Eclipse Adoptium\jdk-21.0.11.10-hotspot`
- **Maven 3.9.9** — `C:\Users\HP\tools\apache-maven-3.9.9\bin\mvn.cmd`

---

## Démarrer en local

Ouvrez **deux terminaux**.

### 1. Backend (API Java) — port 8080

```powershell
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-21.0.11.10-hotspot"
& "C:\Users\HP\tools\apache-maven-3.9.9\bin\mvn.cmd" -f backend/pom.xml spring-boot:run
```

L'API démarre sur http://localhost:8080/api. Au premier lancement, la base de données H2
(en mémoire) est remplie avec des articles de démonstration.

Points d'entrée principaux :
- `GET /api/accueil` — contenu de la page d'accueil (vedettes, plus lus, récents)
- `GET /api/rubriques` — liste des rubriques
- `GET /api/rubriques/{slug}/articles` — articles d'une rubrique
- `GET /api/articles/{slug}` — un article complet
- `GET /api/recherche?q=...` — recherche

### 2. Frontend (site Next.js) — port 3000

```powershell
cd frontend
npm run dev
```

Le site est visible sur http://localhost:3000.

> Si le backend n'est pas démarré, le site reste affichable mais sans articles.

---

## Configuration

Copiez `frontend/.env.local.example` en `frontend/.env.local` et renseignez :

```
NEXT_PUBLIC_API_URL=http://localhost:8080/api   # URL de l'API Java
NEXT_PUBLIC_SITE_URL=http://localhost:3000       # URL publique du site
NEXT_PUBLIC_ADSENSE_CLIENT=                       # identifiant AdSense (voir ci-dessous)
```

---

## Activer Google AdSense (monétisation)

1. Mettez le site en ligne (voir « Déploiement ») et **achetez un nom de domaine**.
2. Créez un compte sur https://adsense.google.com et ajoutez votre domaine.
3. Une fois le compte **approuvé**, Google vous donne un identifiant éditeur au format
   `ca-pub-XXXXXXXXXXXXXXXX`.
4. Renseignez-le dans `frontend/.env.local` :
   ```
   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   ```
5. Dans l'interface AdSense, créez des **blocs d'annonces** et remplacez les identifiants
   `slot` de démonstration (`1111111111`, `2222222222`, `3333333333`) dans le code par les
   vôtres. Les emplacements sont marqués par le composant `EmplacementPub` :
   - Page d'accueil : `app/page.tsx`
   - Page article : `app/article/[slug]/page.tsx`
   - Page rubrique : `app/rubrique/[slug]/page.tsx`
6. Éditez `frontend/public/ads.txt` en remplaçant `pub-0000000000000000` par votre identifiant.

Tant que `NEXT_PUBLIC_ADSENSE_CLIENT` est vide, les emplacements affichent un espace réservé
« Emplacement publicitaire » — pratique pour visualiser le rendu sans compte AdSense.

### Conditions pour être accepté par AdSense
- Un **nom de domaine** propre (pas une URL de test).
- Des **pages légales** : mentions légales, politique de confidentialité (déjà présentes,
  **à compléter** avec vos vraies informations dans `app/mentions-legales` et
  `app/politique-confidentialite`).
- Un **contenu original et régulier** (publiez plusieurs vrais articles).
- Une navigation claire (déjà en place).

---

## Interface d'administration

Une interface complète permet de publier, modifier et supprimer des articles
**sans toucher au code**.

- Adresse : http://localhost:3000/admin
- Clé d'administration par défaut (développement) : `afrivox-admin-2026`
  - Définie côté backend par `afrivox.admin-token` (voir `application.properties`).
  - **En production**, changez-la via la variable d'environnement `ADMIN_TOKEN`.

L'espace d'administration comprend, via un menu latéral :

- **Tableau de bord** : cartes de synthèse (nombre d'articles, vues cumulées,
  collaborateurs, articles à la une) et **graphiques** — articles par rubrique
  (barres), répartition des vues (camembert), articles les plus lus. Les
  graphiques sont dessinés en SVG/CSS, sans dépendance externe.
- **Articles** : liste filtrable, création, modification, suppression.
  Le slug (identifiant d'URL) est généré automatiquement depuis le titre.
  Champs : titre, rubrique, chapô, contenu **HTML**, auteur, image, mise à la une.
- **Collaborateurs** : gestion de l'équipe de rédaction (nom, fonction,
  biographie, courriel, rubrique de prédilection, statut actif). Le nombre
  d'articles signés par chaque collaborateur est calculé automatiquement.
- **Abonnés** : liste des inscrits à la lettre d'information (issus du
  formulaire public du site), avec date d'inscription, **export CSV** et
  désabonnement. Le formulaire newsletter du site enregistre réellement les
  adresses (endpoint public `POST /api/newsletter`, sans doublon).

L'interface d'administration est une **vraie application** : sidebar fixe à
gauche sur ordinateur, menu tiroir (burger) sur mobile.

Les endpoints correspondants sont sous `/api/admin/**` et sont protégés par le
jeton (en-tête `X-Admin-Token`) :
`/api/admin/articles`, `/api/admin/collaborateurs`, `/api/admin/stats`.

> Les articles de démonstration initiaux restent définis dans
> `backend/src/main/java/com/afrivox/api/config/JeuDeDonnees.java`.
> ⚠️ En développement, la base H2 est **en mémoire** : les articles créés
> disparaissent au redémarrage du backend. Passez à **PostgreSQL** (profil `prod`,
> voir `application-prod.properties`) pour une persistance réelle.

## Images

Les visuels des articles de démonstration sont dans `frontend/public/images/`
(format `.webp`, légers). Chaque article référence son image via le champ
`image` (ex. `/images/mon-article.webp`).

Pour un nouvel article, renseignez dans l'admin le champ **Image** avec :
- un chemin local `/images/mon-image.webp` (déposez le fichier dans
  `frontend/public/images/`), ou
- une URL complète `https://…`.

Si aucune image n'est fournie, une icône illustrative sert de repli.

---

## Déploiement (aperçu)

- **Frontend Next.js** → Vercel (idéal) ou Netlify. Renseignez les variables
  `NEXT_PUBLIC_*` dans le tableau de bord de l'hébergeur.
- **Backend Java** → un hébergeur qui exécute une application JVM : Railway, Render,
  Fly.io, ou un VPS. ⚠️ Un backend Java ne peut **pas** être hébergé sur de
  l'hébergement statique gratuit ; prévoyez un petit serveur.
- **Base de données** → PostgreSQL managé (Railway, Render, Supabase, Neon…), en activant
  le profil `prod` et en fournissant `DATABASE_URL`, `DATABASE_USER`, `DATABASE_PASSWORD`.

---

## Structure du projet

```
journal/
├── backend/                     API Java Spring Boot
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/afrivox/api/
│       │   ├── AfrivoxApiApplication.java
│       │   ├── model/           Article, Rubrique
│       │   ├── dto/             objets renvoyés au frontend
│       │   ├── repository/      accès base de données
│       │   ├── service/         logique métier
│       │   ├── controller/      points d'entrée REST
│       │   └── config/          CORS + jeu de données de démo
│       └── resources/           application.properties (H2 dev, PostgreSQL prod)
└── frontend/                    Site Next.js
    ├── app/                     pages (accueil, rubrique, article, recherche, légales…)
    ├── components/              en-tête, pied, cartes, pub AdSense, etc.
    ├── lib/                     client API + types partagés
    └── public/                  ads.txt
```

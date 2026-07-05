package com.afrivox.api.config;

import com.afrivox.api.model.Article;
import com.afrivox.api.model.Rubrique;
import com.afrivox.api.repository.ArticleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

/**
 * Remplit la base avec des articles de démonstration au premier démarrage.
 * À remplacer par vos vrais articles (ou une interface d'administration) plus tard.
 */
@Configuration
public class JeuDeDonnees {

    @Bean
    CommandLineRunner initialiser(ArticleRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return; // déjà peuplé
            }

            creer(repository,
                    "zlecaf-marche-commun-africain",
                    "ZLECAf : où en est vraiment le grand marché commun africain ?",
                    "Lancée pour unifier plus de cinquante marchés nationaux, la Zone de libre-échange continentale africaine avance pas à pas. État des lieux d'un chantier historique qui pourrait transformer l'économie du continent.",
                    Rubrique.AFRIQUE, "fa-earth-africa", "Rédaction AFRIVOX", true, 15420,
                    """
                    <p>La Zone de libre-échange continentale africaine (ZLECAf) est souvent présentée comme le projet économique le plus ambitieux jamais porté par le continent. En rassemblant la quasi-totalité des pays africains au sein d'un même espace commercial, elle vise à créer l'un des plus vastes marchés du monde par le nombre de consommateurs.</p>
                    <h2>Un marché de plus d'un milliard de personnes</h2>
                    <p>L'objectif est clair : faire tomber progressivement les droits de douane sur l'essentiel des marchandises échangées entre pays africains. Aujourd'hui, le commerce entre pays du continent reste faible comparé aux échanges avec le reste du monde. La ZLECAf entend inverser cette tendance en facilitant la circulation des biens et des services.</p>
                    <blockquote>« L'intégration économique n'est pas une option, c'est une nécessité pour peser dans la mondialisation. »<footer>Un négociateur commercial africain</footer></blockquote>
                    <h2>Des obstacles bien réels</h2>
                    <p>Mais le chemin reste semé d'embûches. Les infrastructures de transport demeurent insuffisantes, les procédures douanières varient d'un pays à l'autre, et certaines économies craignent une concurrence accrue. La mise en œuvre effective demande du temps, de la volonté politique et des investissements massifs.</p>
                    <ul>
                      <li>Harmonisation des règles d'origine des produits</li>
                      <li>Modernisation des corridors de transport</li>
                      <li>Numérisation des procédures douanières</li>
                    </ul>
                    <p>Malgré ces défis, de nombreux observateurs estiment que la dynamique est lancée. Chaque avancée, même modeste, rapproche le continent d'un marché véritablement intégré.</p>
                    """);

            creer(repository,
                    "mobile-money-revolution-africaine",
                    "Mobile money : comment l'Afrique a pris une longueur d'avance sur le reste du monde",
                    "Né de la nécessité, le paiement par téléphone mobile est devenu en Afrique un véritable modèle, étudié et copié partout dans le monde.",
                    Rubrique.ECONOMIE, "fa-mobile-screen-button", "Rédaction AFRIVOX", true, 12980,
                    """
                    <p>Alors qu'une grande partie de la population n'a jamais eu de compte bancaire classique, le téléphone portable est devenu, dans de nombreux pays africains, le premier outil financier du quotidien. Envoyer de l'argent à un proche, payer une facture ou régler un commerçant se fait en quelques secondes, par un simple message.</p>
                    <h2>Une réponse à un vrai besoin</h2>
                    <p>Le succès du mobile money s'explique d'abord par un manque : celui d'agences bancaires accessibles à tous. Là où les banques traditionnelles étaient absentes, les opérateurs téléphoniques ont bâti des réseaux d'agents de proximité, présents jusque dans les villages les plus reculés.</p>
                    <blockquote>« Le compte le plus utilisé en Afrique n'est pas bancaire : il est logé dans un téléphone. »</blockquote>
                    <h2>Un modèle qui inspire</h2>
                    <p>Aujourd'hui, ce sont les acteurs financiers du monde entier qui observent l'Afrique pour comprendre comment généraliser les paiements numériques. L'inclusion financière, longtemps considérée comme un défi insurmontable, y trouve des réponses concrètes.</p>
                    <p>Reste à consolider la confiance, à protéger les utilisateurs contre la fraude et à interconnecter les différents services pour aller encore plus loin.</p>
                    """);

            creer(repository,
                    "diplomatie-sommets-climat",
                    "Climat : ce que les grands sommets internationaux changent réellement",
                    "Entre promesses solennelles et résultats concrets, les grandes conférences sur le climat suscitent autant d'espoirs que de critiques. Décryptage.",
                    Rubrique.MONDE, "fa-globe", "Rédaction AFRIVOX", true, 9870,
                    """
                    <p>Chaque année, les grandes conférences internationales sur le climat rassemblent dirigeants, scientifiques et représentants de la société civile. Elles sont scrutées, commentées, parfois critiquées. Mais que changent-elles vraiment sur le terrain ?</p>
                    <h2>Des engagements sur le papier</h2>
                    <p>Ces sommets aboutissent souvent à des déclarations communes et à des objectifs chiffrés. Le principal enjeu reste toutefois leur application concrète, qui dépend de la volonté de chaque pays et des moyens financiers réellement mobilisés.</p>
                    <h2>La question du financement</h2>
                    <p>Pour de nombreux pays du Sud, la priorité est claire : sans financements suffisants, les engagements resteront lettre morte. L'adaptation aux effets déjà visibles du changement climatique — sécheresses, inondations, érosion des côtes — exige des ressources considérables.</p>
                    <p>Au-delà des discours, c'est donc la traduction des promesses en actions qui déterminera l'efficacité de ces rendez-vous.</p>
                    """);

            creer(repository,
                    "football-africain-formation-locale",
                    "Football africain : la formation locale, nouveau moteur du continent",
                    "Des académies de plus en plus performantes forment sur place les talents de demain, réduisant la dépendance aux clubs étrangers.",
                    Rubrique.SPORT, "fa-futbol", "Rédaction AFRIVOX", false, 8450,
                    """
                    <p>Longtemps, les jeunes talents africains devaient quitter très tôt le continent pour espérer percer. Cette époque évolue : des centres de formation modernes émergent un peu partout, offrant un encadrement de haut niveau sans quitter le pays.</p>
                    <h2>Investir dans la jeunesse</h2>
                    <p>Ces académies misent sur un suivi complet : entraînement, scolarité, nutrition et préparation mentale. L'objectif n'est plus seulement de produire des joueurs, mais de bâtir des parcours durables.</p>
                    <blockquote>« Former chez soi, c'est garder la valeur du talent sur le continent. »</blockquote>
                    <h2>Un impact au-delà du terrain</h2>
                    <p>Cette dynamique crée des emplois, valorise le savoir-faire local et renforce l'attractivité des championnats nationaux. Les grands clubs internationaux, eux, viennent désormais observer directement ces viviers de talents.</p>
                    """);

            creer(repository,
                    "afrobeats-conquete-mondiale",
                    "L'afrobeats à la conquête du monde : itinéraire d'un phénomène",
                    "Des studios de Lagos aux premières places des classements mondiaux, la musique africaine s'impose comme une force culturelle majeure.",
                    Rubrique.CULTURE, "fa-music", "Rédaction AFRIVOX", false, 11230,
                    """
                    <p>En quelques années, l'afrobeats est passé d'un phénomène régional à un courant musical mondial. Les artistes africains remplissent les salles sur tous les continents et collaborent avec les plus grandes stars internationales.</p>
                    <h2>Une esthétique reconnaissable</h2>
                    <p>Rythmes chaloupés, mélodies entêtantes et textes multilingues : l'afrobeats puise dans un riche héritage tout en assumant une production résolument moderne. Cette identité forte séduit bien au-delà des frontières africaines.</p>
                    <h2>Une industrie qui se structure</h2>
                    <p>Derrière les succès, c'est toute une filière qui se professionnalise : labels, plateformes de diffusion, festivals, management. La musique devient un secteur économique à part entière, générateur de revenus et de rayonnement.</p>
                    <p>Le défi désormais : transformer cette vague en industrie durable, capable de rémunérer équitablement ses créateurs.</p>
                    """);

            creer(repository,
                    "startups-africaines-hubs-tech",
                    "Start-up : ces hubs qui font bouger la tech africaine",
                    "Lagos, Nairobi, Le Caire, Le Cap : plongée dans les capitales de l'innovation qui attirent investisseurs et jeunes talents.",
                    Rubrique.TECH, "fa-microchip", "Rédaction AFRIVOX", false, 7620,
                    """
                    <p>Une nouvelle génération d'entrepreneurs façonne l'avenir numérique du continent. Portées par une population jeune et connectée, les start-up africaines se multiplient et s'attaquent à des problèmes concrets du quotidien.</p>
                    <h2>Des écosystèmes dynamiques</h2>
                    <p>Quelques grandes villes concentrent l'essentiel de cette effervescence. On y trouve des espaces de travail partagés, des incubateurs, des programmes de financement et une communauté soudée de développeurs et de créateurs.</p>
                    <blockquote>« L'innovation africaine ne copie pas : elle invente ses propres solutions. »</blockquote>
                    <h2>Des secteurs porteurs</h2>
                    <p>Finance numérique, santé, agriculture, logistique, éducation : les domaines d'application sont vastes. Les solutions imaginées répondent souvent à des besoins que les modèles importés ne couvraient pas.</p>
                    <p>Le principal défi reste l'accès au financement sur le long terme, indispensable pour passer de la bonne idée à l'entreprise solide.</p>
                    """);

            // Quelques articles supplémentaires pour étoffer les rubriques
            creer(repository, "urbanisation-metropoles-africaines",
                    "Urbanisation : les métropoles africaines face au défi du logement",
                    "La croissance rapide des villes impose de repenser l'habitat, les transports et les services publics.",
                    Rubrique.AFRIQUE, "fa-city", "Rédaction AFRIVOX", false, 4300,
                    "<p>Les villes africaines comptent parmi les plus dynamiques du monde. Cette croissance rapide s'accompagne d'un défi majeur : loger décemment des populations toujours plus nombreuses tout en préservant la qualité de vie.</p><p>Des solutions émergent : construction modulaire, matériaux locaux, planification urbaine repensée. L'enjeu est de bâtir des villes inclusives et durables.</p>");

            creer(repository, "energie-solaire-hors-reseau",
                    "Énergie : le solaire hors réseau électrifie les zones rurales",
                    "Là où le réseau national n'arrive pas, des kits solaires apportent l'électricité à des millions de foyers.",
                    Rubrique.ECONOMIE, "fa-bolt", "Rédaction AFRIVOX", false, 5120,
                    "<p>Dans de nombreuses régions rurales, l'électricité arrive désormais par le soleil plutôt que par le réseau. Des kits solaires abordables, payés par petites mensualités, transforment le quotidien de millions de familles.</p><p>Éclairage, recharge de téléphone, petits appareils : l'accès à l'énergie ouvre la voie à de nouvelles activités économiques.</p>");

            creer(repository, "transition-energetique-puissances",
                    "Transition énergétique : où en sont les grandes puissances ?",
                    "Entre ambitions affichées et réalités industrielles, le basculement vers les énergies propres progresse à des rythmes très inégaux.",
                    Rubrique.MONDE, "fa-leaf", "Leïla Benali", false, 3980,
                    "<p>La transition vers les énergies renouvelables s'accélère, mais à des vitesses très différentes selon les régions du monde. Investissements, réglementations et innovations dessinent une carte contrastée.</p><p>Le défi est double : réduire les émissions tout en garantissant un approvisionnement fiable et abordable.</p>");

            // ---- Afrique ----
            creer(repository, "sante-afrique-innovations",
                    "Santé : l'Afrique invente sa propre médecine de proximité",
                    "Face au manque d'infrastructures, des solutions innovantes rapprochent les soins des populations les plus éloignées.",
                    Rubrique.AFRIQUE, "fa-heart-pulse", "Aminata Diallo", false, 6240,
                    "<p>Cliniques mobiles, télémédecine, agents de santé communautaires : partout sur le continent, des initiatives réinventent l'accès aux soins. L'objectif est de soigner au plus près, sans attendre l'hôpital de la grande ville.</p><h2>La technologie au service du soin</h2><p>Le téléphone permet désormais un premier diagnostic à distance, l'envoi d'ordonnances et le suivi des patients chroniques. Ces outils simples changent des vies là où le médecin reste rare.</p><p>Reste à former davantage de personnel et à pérenniser le financement de ces dispositifs prometteurs.</p>");

            creer(repository, "education-numerique-afrique",
                    "Éducation : le numérique transforme l'école africaine",
                    "Tablettes, cours en ligne et ressources ouvertes bousculent les méthodes d'enseignement traditionnelles.",
                    Rubrique.AFRIQUE, "fa-graduation-cap", "Aminata Diallo", false, 5410,
                    "<p>De plus en plus d'écoles intègrent des outils numériques pour compléter l'enseignement classique. Les ressources éducatives en ligne ouvrent l'accès au savoir, même là où les manuels manquent.</p><p>Le défi de la connexion et de l'électricité demeure, mais les progrès sont réels et l'enthousiasme des élèves, communicatif.</p>");

            // ---- Économie ----
            creer(repository, "zone-franc-reforme-monetaire",
                    "Monnaie : le débat sur les réformes monétaires s'intensifie",
                    "La question de la souveraineté monétaire agite les économistes et les responsables politiques du continent.",
                    Rubrique.ECONOMIE, "fa-coins", "Kwame Mensah", false, 4870,
                    "<p>Le débat sur les monnaies et leur gouvernance revient régulièrement au premier plan. Il touche à des enjeux de souveraineté, de stabilité et de développement.</p><h2>Un équilibre délicat</h2><p>Toute réforme doit concilier confiance des marchés, maîtrise de l'inflation et marges de manœuvre pour financer l'économie. Un exercice d'équilibriste que suivent de près investisseurs et citoyens.</p>");

            creer(repository, "commerce-informel-afrique",
                    "L'économie informelle, poumon méconnu des villes africaines",
                    "Elle emploie la majorité des actifs et irrigue le quotidien, mais reste largement invisible dans les statistiques.",
                    Rubrique.ECONOMIE, "fa-store", "Kwame Mensah", false, 5980,
                    "<p>Marchés, petits métiers, commerce de rue : l'économie informelle fait vivre des millions de familles. Elle représente une part considérable de l'activité, souvent sous-estimée.</p><p>La formaliser progressivement, sans étouffer sa vitalité, est l'un des grands défis des politiques publiques.</p>");

            // ---- Monde ----
            creer(repository, "relations-afrique-asie",
                    "Le rapprochement entre l'Afrique et l'Asie redessine le commerce mondial",
                    "Investissements croisés et nouvelles routes commerciales renforcent des liens économiques stratégiques.",
                    Rubrique.MONDE, "fa-ship", "Leïla Benali", true, 8120,
                    "<p>Les échanges entre l'Afrique et l'Asie connaissent une croissance soutenue. Infrastructures, énergie, industrie : les partenariats se multiplient et transforment les équilibres économiques.</p><h2>Des opportunités et des vigilances</h2><p>Ces relations offrent des débouchés et des financements, mais appellent aussi à préserver les intérêts locaux et à négocier des accords équilibrés.</p>");

            creer(repository, "migrations-enjeux-mondiaux",
                    "Migrations : comprendre un phénomène mondial complexe",
                    "Au-delà des idées reçues, les mobilités humaines répondent à des logiques économiques, climatiques et familiales.",
                    Rubrique.MONDE, "fa-earth-americas", "Leïla Benali", false, 4520,
                    "<p>Les migrations sont un phénomène ancien et mondial, aux causes multiples. Les comprendre suppose de dépasser les simplifications et de regarder les faits.</p><p>Emploi, éducation, climat, liens familiaux : les raisons de partir — ou de rester — sont diverses et souvent entremêlées.</p>");

            // ---- Sport ----
            creer(repository, "can-competition-phare",
                    "La CAN, vitrine du football continental",
                    "La Coupe d'Afrique des nations rassemble et passionne, révélant chaque édition de nouveaux talents.",
                    Rubrique.SPORT, "fa-trophy", "Thomas Okafor", true, 9340,
                    "<p>Rendez-vous majeur du football africain, la compétition phare du continent fait vibrer les supporters et met en lumière des joueurs promis à de grandes carrières.</p><p>Au-delà du sport, elle porte un formidable élan populaire et une fierté partagée.</p>");

            creer(repository, "athletisme-africain-marathon",
                    "Athlétisme : la domination africaine sur le fond et le marathon",
                    "Sur les longues distances, les athlètes du continent continuent d'écrire l'histoire de leur discipline.",
                    Rubrique.SPORT, "fa-person-running", "Thomas Okafor", false, 6710,
                    "<p>Depuis des décennies, les coureurs africains règnent sur les épreuves de fond. Derrière les records, un travail acharné, une culture de l'effort et des filières de formation solides.</p><p>La relève est déjà là, prête à prolonger cette tradition d'excellence.</p>");

            creer(repository, "basket-afrique-nba",
                    "Basket : la filière africaine séduit la NBA",
                    "De plus en plus de joueurs formés sur le continent rejoignent les meilleurs championnats du monde.",
                    Rubrique.SPORT, "fa-basketball", "Thomas Okafor", false, 5230,
                    "<p>Le basket africain monte en puissance. Académies, tournois et partenariats internationaux ouvrent aux jeunes talents les portes des plus grandes ligues.</p><p>Un cercle vertueux qui inspire toute une génération.</p>");

            // ---- Culture ----
            creer(repository, "cinema-africain-nollywood",
                    "Cinéma : Nollywood et la nouvelle vague du film africain",
                    "Des industries locales dynamiques racontent le continent avec leurs propres récits et leur propre esthétique.",
                    Rubrique.CULTURE, "fa-film", "Fatou Ndiaye", true, 7890,
                    "<p>Le cinéma africain connaît un essor remarquable. Portées par des industries locales fécondes, de nouvelles voix racontent des histoires ancrées dans leurs réalités.</p><h2>Une reconnaissance mondiale</h2><p>Festivals et plateformes internationales offrent désormais une vitrine à ces œuvres, saluées pour leur inventivité et leur authenticité.</p>");

            creer(repository, "mode-africaine-createurs",
                    "Mode : les créateurs africains à l'avant-garde",
                    "Entre héritage textile et audace contemporaine, la mode du continent s'impose sur les podiums du monde.",
                    Rubrique.CULTURE, "fa-shirt", "Fatou Ndiaye", false, 5640,
                    "<p>Les créateurs africains conjuguent savoir-faire traditionnel et vision moderne. Leurs collections, remarquées à l'international, portent une identité forte et assumée.</p><p>Une créativité qui rayonne et fait de la mode un puissant vecteur culturel.</p>");

            creer(repository, "litterature-africaine-prix",
                    "Littérature : les voix africaines primées dans le monde",
                    "Romanciers et poètes du continent multiplient les distinctions et enrichissent la littérature mondiale.",
                    Rubrique.CULTURE, "fa-book-open", "Fatou Ndiaye", false, 4980,
                    "<p>La littérature africaine s'impose sur la scène mondiale. Les prix les plus prestigieux récompensent des auteurs dont les récits, exigeants et universels, touchent des lecteurs partout.</p><p>Une reconnaissance méritée pour des plumes longtemps restées dans l'ombre.</p>");

            // ---- Tech ----
            creer(repository, "intelligence-artificielle-afrique",
                    "L'intelligence artificielle au service du développement africain",
                    "Agriculture, santé, langues locales : l'IA ouvre des perspectives concrètes, à condition d'être maîtrisée.",
                    Rubrique.TECH, "fa-robot", "David Kamau", true, 8760,
                    "<p>L'intelligence artificielle suscite de grands espoirs sur le continent. Prévision des récoltes, aide au diagnostic médical, traitement des langues locales : les applications concrètes se multiplient.</p><h2>Bâtir une IA africaine</h2><p>L'enjeu est de développer des solutions adaptées aux réalités locales, avec des données et des talents du continent, plutôt que d'importer des modèles conçus ailleurs.</p>");

            creer(repository, "fintech-afrique-levees-fonds",
                    "Fintech : les levées de fonds records du continent",
                    "Les jeunes pousses de la finance numérique attirent des investisseurs du monde entier.",
                    Rubrique.TECH, "fa-money-bill-trend-up", "David Kamau", false, 6320,
                    "<p>La fintech est le fer de lance de l'écosystème technologique africain. Paiements, crédit, assurance : les start-up réinventent les services financiers et séduisent les investisseurs.</p><p>Ces succès financent la croissance et créent des emplois qualifiés.</p>");

            creer(repository, "connectivite-internet-afrique",
                    "Connectivité : le défi de l'accès à Internet pour tous",
                    "Câbles sous-marins, fibre et réseaux mobiles étendent la couverture, mais des zones entières restent à l'écart.",
                    Rubrique.TECH, "fa-wifi", "David Kamau", false, 5090,
                    "<p>L'accès à Internet progresse rapidement grâce aux investissements dans les infrastructures. Pourtant, le coût et la couverture restent des obstacles pour une partie de la population.</p><p>Réduire cette fracture numérique est essentiel pour ne laisser personne de côté.</p>");

            // Enrichissement : remplace le contenu court des articles phares par
            // des versions longues (rédigées) chargées depuis articles-riches.json.
            try (var flux = getClass().getClassLoader().getResourceAsStream("articles-riches.json")) {
                if (flux != null) {
                    var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
                    java.util.Map<String, String> riches = mapper.readValue(
                            flux,
                            new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, String>>() {});
                    riches.forEach((slug, html) -> repository.findBySlug(slug).ifPresent(a -> {
                        a.setContenu(html);
                        repository.save(a);
                    }));
                }
            } catch (Exception e) {
                // En cas de souci de lecture, on conserve le contenu par défaut.
            }

            // Un article laissé en brouillon pour illustrer le statut (masqué du public).
            repository.findBySlug("migrations-enjeux-mondiaux").ifPresent(a -> {
                a.setStatut(com.afrivox.api.model.StatutArticle.BROUILLON);
                repository.save(a);
            });

            // Étiquettes (par rubrique) et « j'aime » de démonstration.
            java.util.Map<Rubrique, String> tags = java.util.Map.of(
                    Rubrique.AFRIQUE, "Afrique, Société",
                    Rubrique.MONDE, "International, Géopolitique",
                    Rubrique.ECONOMIE, "Économie, Finance",
                    Rubrique.SPORT, "Sport, Compétition",
                    Rubrique.CULTURE, "Culture, Arts",
                    Rubrique.TECH, "Innovation, Numérique");
            repository.findAll().forEach(a -> {
                a.setEtiquettes(tags.getOrDefault(a.getRubrique(), "Actualité"));
                a.setLikes(Math.max(3, a.getNombreVues() / 25));
                repository.save(a);
            });
        };
    }

    /**
     * Ajoute des commentaires de démonstration sur quelques articles.
     */
    @Bean
    CommandLineRunner initialiserCommentaires(
            com.afrivox.api.repository.CommentaireRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }
            creerCommentaire(repository, "zlecaf-marche-commun-africain", "Ibrahim",
                    "Article très clair sur un sujet complexe. Merci pour cette synthèse !");
            creerCommentaire(repository, "zlecaf-marche-commun-africain", "Nadia",
                    "Il faudrait aussi parler des infrastructures routières, c'est le vrai frein selon moi.");
            creerCommentaire(repository, "mobile-money-revolution-africaine", "Serge",
                    "Le mobile money a changé ma vie de commerçant. Bel article.");
            creerCommentaire(repository, "afrobeats-conquete-mondiale", "Aïcha",
                    "Fière de voir notre musique rayonner partout dans le monde !");
            creerCommentaire(repository, "intelligence-artificielle-afrique", "Kofi",
                    "La question des langues locales est essentielle, contente qu'elle soit abordée.");
            creerCommentaire(repository, "football-africain-formation-locale", "Mamadou",
                    "Les académies locales sont l'avenir. Espérons que les moyens suivront.");
        };
    }

    private void creerCommentaire(
            com.afrivox.api.repository.CommentaireRepository repository,
            String slug, String auteur, String contenu) {
        com.afrivox.api.model.Commentaire c = new com.afrivox.api.model.Commentaire();
        c.setSlugArticle(slug);
        c.setAuteur(auteur);
        c.setContenu(contenu);
        c.setDateCreation(java.time.LocalDateTime.now().minusHours(repository.count() * 5 + 1));
        c.setApprouve(true);
        repository.save(c);
    }

    /**
     * Remplit la liste des collaborateurs (équipe de rédaction) au démarrage.
     */
    @Bean
    CommandLineRunner initialiserCollaborateurs(
            com.afrivox.api.repository.CollaborateurRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }
            creerCollaborateur(repository, "Aminata Diallo", "Rédactrice en chef",
                    "Journaliste chevronnée, elle dirige la rédaction et suit de près l'actualité du continent.",
                    "a.diallo@afrivox.com", "afrique");
            creerCollaborateur(repository, "Kwame Mensah", "Journaliste Économie",
                    "Spécialiste des questions économiques et financières africaines.",
                    "k.mensah@afrivox.com", "economie");
            creerCollaborateur(repository, "Leïla Benali", "Journaliste International",
                    "Couvre la géopolitique et les relations internationales.",
                    "l.benali@afrivox.com", "monde");
            creerCollaborateur(repository, "Thomas Okafor", "Journaliste Sport",
                    "Passionné de football et de sport africain sous toutes ses formes.",
                    "t.okafor@afrivox.com", "sport");
            creerCollaborateur(repository, "Fatou Ndiaye", "Journaliste Culture",
                    "Suit la musique, le cinéma et les arts du continent.",
                    "f.ndiaye@afrivox.com", "culture");
            creerCollaborateur(repository, "David Kamau", "Journaliste Tech",
                    "Explore l'innovation, les start-up et le numérique africain.",
                    "d.kamau@afrivox.com", "tech");
        };
    }

    private void creerCollaborateur(
            com.afrivox.api.repository.CollaborateurRepository repository,
            String nom, String role, String bio, String courriel, String rubrique) {
        com.afrivox.api.model.Collaborateur c = new com.afrivox.api.model.Collaborateur();
        c.setNom(nom);
        c.setRole(role);
        c.setBio(bio);
        c.setCourriel(courriel);
        c.setRubrique(rubrique);
        c.setActif(true);
        repository.save(c);
    }

    /**
     * Ajoute quelques abonnés de démonstration à la lettre d'information.
     */
    @Bean
    CommandLineRunner initialiserAbonnes(
            com.afrivox.api.repository.AbonneRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }
            String[] courriels = {
                    "lecteur.fidele@example.com", "marie.kone@example.com",
                    "paul.mbeki@example.com", "sarah.toure@example.com",
                    "jean.diop@example.com", "awa.camara@example.com",
                    "contact.pro@example.com", "abonne.matinal@example.com",
            };
            int i = 0;
            for (String courriel : courriels) {
                com.afrivox.api.model.Abonne a = new com.afrivox.api.model.Abonne();
                a.setCourriel(courriel);
                a.setDateInscription(java.time.LocalDateTime.now().minusDays(i++).minusHours(2));
                a.setActif(true);
                repository.save(a);
            }
        };
    }

    private void creer(ArticleRepository repository, String slug, String titre, String chapo,
                       Rubrique rubrique, String icone, String auteur, boolean vedette,
                       long vues, String contenu) {
        Article a = new Article();
        a.setSlug(slug);
        a.setTitre(titre);
        a.setChapo(chapo);
        a.setRubrique(rubrique);
        a.setIcone(icone);
        a.setImage("/images/" + slug + ".webp");
        a.setAuteur(auteur);
        a.setVedette(vedette);
        a.setNombreVues(vues);
        a.setContenu(contenu);
        a.setDatePublication(LocalDateTime.now().minusHours(repository.count() * 3 + 1));
        repository.save(a);
    }
}

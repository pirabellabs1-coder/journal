package com.afrivox.api.service;

import com.afrivox.api.dto.ArticleDetail;
import com.afrivox.api.dto.ArticleForm;
import com.afrivox.api.dto.ArticleResume;
import com.afrivox.api.model.Article;
import com.afrivox.api.model.Rubrique;
import com.afrivox.api.repository.ArticleRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ArticleService {

    private final ArticleRepository repository;

    public ArticleService(ArticleRepository repository) {
        this.repository = repository;
    }

    // Ne renvoie côté public que les articles publiés (pas les brouillons).
    private static boolean estPublie(Article a) {
        return a.getStatut() == com.afrivox.api.model.StatutArticle.PUBLIE;
    }

    public List<ArticleResume> tousLesResumes(int page, int taille) {
        Pageable pageable = PageRequest.of(page, taille);
        return repository.findAllByOrderByDatePublicationDesc(pageable)
                .stream().filter(ArticleService::estPublie)
                .map(ArticleResume::depuis).toList();
    }

    public List<ArticleResume> parRubrique(String slug, int page, int taille) {
        Rubrique rubrique = Rubrique.parSlug(slug);
        Pageable pageable = PageRequest.of(page, taille);
        Page<Article> resultat = repository.findByRubriqueOrderByDatePublicationDesc(rubrique, pageable);
        return resultat.stream().filter(ArticleService::estPublie)
                .map(ArticleResume::depuis).toList();
    }

    public List<ArticleResume> vedettes() {
        return repository.findByVedetteTrueOrderByDatePublicationDesc()
                .stream().filter(ArticleService::estPublie)
                .map(ArticleResume::depuis).toList();
    }

    public List<ArticleResume> plusLus() {
        return repository.findTop6ByOrderByNombreVuesDesc()
                .stream().filter(ArticleService::estPublie)
                .map(ArticleResume::depuis).toList();
    }

    /** Similaires à partir du slug (sans incrémenter les vues de l'article). */
    public List<ArticleResume> similairesParSlug(String slug, int limite) {
        Article a = repository.findBySlug(slug)
                .orElseThrow(() -> new ArticleIntrouvableException(slug));
        return similaires(slug, a.getRubrique().getSlug(), limite);
    }

    /** Articles de la même rubrique (hors l'article courant), publiés. */
    public List<ArticleResume> similaires(String slugCourant, String slugRubrique, int limite) {
        Rubrique rubrique = Rubrique.parSlug(slugRubrique);
        return repository.findByRubriqueOrderByDatePublicationDesc(rubrique, PageRequest.of(0, 12))
                .stream()
                .filter(ArticleService::estPublie)
                .filter(a -> !a.getSlug().equals(slugCourant))
                .limit(limite)
                .map(ArticleResume::depuis)
                .toList();
    }

    public List<ArticleResume> recherche(String q) {
        if (q == null || q.isBlank()) {
            return List.of();
        }
        return repository.findTop10ByTitreContainingIgnoreCaseOrChapoContainingIgnoreCase(q, q)
                .stream().filter(ArticleService::estPublie)
                .map(ArticleResume::depuis).toList();
    }

    /** Incrémente le compteur de « j'aime » et renvoie le total. */
    public long aimer(String slug) {
        Article a = repository.findBySlug(slug)
                .orElseThrow(() -> new ArticleIntrouvableException(slug));
        a.setLikes(a.getLikes() + 1);
        repository.save(a);
        return a.getLikes();
    }

    /** Articles publiés portant une étiquette donnée. */
    public List<ArticleResume> parEtiquette(String etiquette) {
        String cible = etiquette.trim().toLowerCase();
        return repository.findAllByOrderByDatePublicationDesc(PageRequest.of(0, 200))
                .stream()
                .filter(ArticleService::estPublie)
                .filter(a -> a.getEtiquettes() != null
                        && java.util.Arrays.stream(a.getEtiquettes().split(","))
                        .map(s -> s.trim().toLowerCase())
                        .anyMatch(cible::equals))
                .map(ArticleResume::depuis)
                .toList();
    }

    /** Articles publiés signés par un auteur donné. */
    public List<ArticleResume> parAuteur(String nom) {
        return repository.findAllByOrderByDatePublicationDesc(PageRequest.of(0, 200))
                .stream()
                .filter(ArticleService::estPublie)
                .filter(a -> a.getAuteur() != null && a.getAuteur().equalsIgnoreCase(nom))
                .map(ArticleResume::depuis)
                .toList();
    }

    /**
     * Récupère un article par son slug et incrémente son compteur de vues.
     */
    public ArticleDetail parSlug(String slug) {
        Article article = repository.findBySlug(slug)
                .orElseThrow(() -> new ArticleIntrouvableException(slug));
        article.setNombreVues(article.getNombreVues() + 1);
        repository.save(article);
        return ArticleDetail.depuis(article);
    }

    // ===================== Administration =====================

    /** Tous les articles (récents d'abord), pour l'interface d'administration. */
    public List<ArticleResume> listerPourAdmin() {
        return repository.findAll(
                org.springframework.data.domain.Sort.by(
                        org.springframework.data.domain.Sort.Direction.DESC, "datePublication"))
                .stream().map(ArticleResume::depuis).toList();
    }

    /** Un article complet par son identifiant (sans incrémenter les vues). */
    public ArticleDetail detailParId(Long id) {
        return ArticleDetail.depuis(chargerParId(id));
    }

    /** Crée un nouvel article à partir du formulaire d'administration. */
    public ArticleDetail creer(ArticleForm form) {
        Article article = new Article();
        appliquer(form, article);
        article.setDatePublication(LocalDateTime.now());
        article.setNombreVues(0);
        return ArticleDetail.depuis(repository.save(article));
    }

    /** Met à jour un article existant. */
    public ArticleDetail modifier(Long id, ArticleForm form) {
        Article article = chargerParId(id);
        appliquer(form, article);
        return ArticleDetail.depuis(repository.save(article));
    }

    /** Supprime un article. */
    public void supprimer(Long id) {
        if (!repository.existsById(id)) {
            throw new ArticleIntrouvableException("id=" + id);
        }
        repository.deleteById(id);
    }

    private Article chargerParId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ArticleIntrouvableException("id=" + id));
    }

    /** Recopie les champs du formulaire dans l'entité (avec slug unique). */
    private void appliquer(ArticleForm form, Article article) {
        String slugSouhaite = (form.slug() == null || form.slug().isBlank())
                ? Slugueur.generer(form.titre())
                : Slugueur.generer(form.slug());
        article.setSlug(slugUnique(slugSouhaite, article.getId()));
        article.setTitre(form.titre());
        article.setChapo(form.chapo());
        article.setContenu(form.contenu());
        article.setRubrique(Rubrique.valueOf(form.rubrique().toUpperCase()));
        article.setAuteur(
                form.auteur() == null || form.auteur().isBlank()
                        ? "Rédaction AFRIVOX" : form.auteur());
        article.setIcone(form.icone());
        article.setImage(form.image());
        article.setVedette(form.vedette());
        article.setStatut(
                "BROUILLON".equalsIgnoreCase(form.statut())
                        ? com.afrivox.api.model.StatutArticle.BROUILLON
                        : com.afrivox.api.model.StatutArticle.PUBLIE);
        article.setEtiquettes(form.etiquettes());
    }

    /** Garantit l'unicité du slug en ajoutant un suffixe numérique si besoin. */
    private String slugUnique(String base, Long idActuel) {
        String candidat = base;
        int suffixe = 2;
        while (true) {
            var existant = repository.findBySlug(candidat);
            if (existant.isEmpty() || existant.get().getId().equals(idActuel)) {
                return candidat;
            }
            candidat = base + "-" + suffixe++;
        }
    }
}

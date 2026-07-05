package com.afrivox.api.service;

import com.afrivox.api.dto.RubriqueDto;
import com.afrivox.api.dto.StatsDto;
import com.afrivox.api.model.Article;
import com.afrivox.api.model.Rubrique;
import com.afrivox.api.repository.ArticleRepository;
import com.afrivox.api.repository.CollaborateurRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class StatsService {

    private final ArticleRepository articleRepository;
    private final CollaborateurRepository collaborateurRepository;
    private final com.afrivox.api.repository.AbonneRepository abonneRepository;
    private final com.afrivox.api.repository.CommentaireRepository commentaireRepository;

    public StatsService(ArticleRepository articleRepository,
                        CollaborateurRepository collaborateurRepository,
                        com.afrivox.api.repository.AbonneRepository abonneRepository,
                        com.afrivox.api.repository.CommentaireRepository commentaireRepository) {
        this.articleRepository = articleRepository;
        this.collaborateurRepository = collaborateurRepository;
        this.abonneRepository = abonneRepository;
        this.commentaireRepository = commentaireRepository;
    }

    public StatsDto calculer() {
        List<Article> articles = articleRepository.findAll();

        long totalVues = articles.stream().mapToLong(Article::getNombreVues).sum();
        long totalVedettes = articles.stream().filter(Article::isVedette).count();

        // Agrégation par rubrique (dans l'ordre de l'énumération).
        List<StatsDto.RubriqueStat> parRubrique = new ArrayList<>();
        for (Rubrique r : Rubrique.values()) {
            long nb = articles.stream().filter(a -> a.getRubrique() == r).count();
            long vues = articles.stream().filter(a -> a.getRubrique() == r)
                    .mapToLong(Article::getNombreVues).sum();
            parRubrique.add(new StatsDto.RubriqueStat(RubriqueDto.depuis(r), nb, vues));
        }

        // Top 6 des articles les plus lus.
        List<StatsDto.TopArticle> top = articles.stream()
                .sorted(Comparator.comparingLong(Article::getNombreVues).reversed())
                .limit(6)
                .map(a -> new StatsDto.TopArticle(
                        a.getTitre(), a.getSlug(), a.getRubrique().getLibelle(), a.getNombreVues()))
                .toList();

        return new StatsDto(
                articles.size(),
                totalVues,
                collaborateurRepository.count(),
                totalVedettes,
                abonneRepository.count(),
                commentaireRepository.count(),
                parRubrique,
                top);
    }
}

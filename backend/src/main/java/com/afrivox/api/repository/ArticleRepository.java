package com.afrivox.api.repository;

import com.afrivox.api.model.Article;
import com.afrivox.api.model.Rubrique;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ArticleRepository extends JpaRepository<Article, Long> {

    Optional<Article> findBySlug(String slug);

    Page<Article> findByRubriqueOrderByDatePublicationDesc(Rubrique rubrique, Pageable pageable);

    List<Article> findByVedetteTrueOrderByDatePublicationDesc();

    List<Article> findTop6ByOrderByNombreVuesDesc();

    Page<Article> findAllByOrderByDatePublicationDesc(Pageable pageable);

    List<Article> findTop10ByTitreContainingIgnoreCaseOrChapoContainingIgnoreCase(String titre, String chapo);

    long countByAuteur(String auteur);

    long countByRubrique(Rubrique rubrique);
}

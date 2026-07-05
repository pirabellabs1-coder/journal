package com.afrivox.api.service;

import com.afrivox.api.dto.CollaborateurDto;
import com.afrivox.api.dto.CollaborateurForm;
import com.afrivox.api.model.Collaborateur;
import com.afrivox.api.repository.ArticleRepository;
import com.afrivox.api.repository.CollaborateurRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CollaborateurService {

    private final CollaborateurRepository repository;
    private final ArticleRepository articleRepository;

    public CollaborateurService(CollaborateurRepository repository, ArticleRepository articleRepository) {
        this.repository = repository;
        this.articleRepository = articleRepository;
    }

    public List<CollaborateurDto> lister() {
        return repository.findAll().stream()
                .map(c -> CollaborateurDto.depuis(c, articleRepository.countByAuteur(c.getNom())))
                .toList();
    }

    public CollaborateurDto creer(CollaborateurForm form) {
        Collaborateur c = new Collaborateur();
        appliquer(form, c);
        return toDto(repository.save(c));
    }

    public CollaborateurDto modifier(Long id, CollaborateurForm form) {
        Collaborateur c = repository.findById(id)
                .orElseThrow(() -> new ArticleIntrouvableException("collaborateur id=" + id));
        appliquer(form, c);
        return toDto(repository.save(c));
    }

    public void supprimer(Long id) {
        if (!repository.existsById(id)) {
            throw new ArticleIntrouvableException("collaborateur id=" + id);
        }
        repository.deleteById(id);
    }

    private void appliquer(CollaborateurForm form, Collaborateur c) {
        c.setNom(form.nom());
        c.setRole(form.role());
        c.setBio(form.bio());
        c.setCourriel(form.courriel());
        c.setRubrique(form.rubrique());
        c.setActif(form.actif());
    }

    private CollaborateurDto toDto(Collaborateur c) {
        return CollaborateurDto.depuis(c, articleRepository.countByAuteur(c.getNom()));
    }
}

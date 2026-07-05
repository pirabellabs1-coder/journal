package com.afrivox.api.service;

import com.afrivox.api.dto.AbonneDto;
import com.afrivox.api.model.Abonne;
import com.afrivox.api.repository.AbonneRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NewsletterService {

    private final AbonneRepository repository;

    public NewsletterService(AbonneRepository repository) {
        this.repository = repository;
    }

    /**
     * Inscrit une adresse. Idempotent : renvoie « false » si déjà inscrite.
     */
    public boolean inscrire(String courriel) {
        String propre = courriel.trim().toLowerCase();
        if (repository.existsByCourrielIgnoreCase(propre)) {
            return false;
        }
        Abonne a = new Abonne();
        a.setCourriel(propre);
        a.setDateInscription(LocalDateTime.now());
        a.setActif(true);
        repository.save(a);
        return true;
    }

    public List<AbonneDto> lister() {
        return repository.findAllByOrderByDateInscriptionDesc()
                .stream().map(AbonneDto::depuis).toList();
    }

    public void supprimer(Long id) {
        if (!repository.existsById(id)) {
            throw new ArticleIntrouvableException("abonné id=" + id);
        }
        repository.deleteById(id);
    }

    public long compter() {
        return repository.count();
    }
}

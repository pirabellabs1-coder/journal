package com.afrivox.api.controller;

import com.afrivox.api.dto.InscriptionForm;
import com.afrivox.api.service.NewsletterService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Point d'entrée public d'inscription à la lettre d'information.
 */
@RestController
@RequestMapping("/api/newsletter")
public class NewsletterController {

    private final NewsletterService service;

    public NewsletterController(NewsletterService service) {
        this.service = service;
    }

    @PostMapping
    public Map<String, Object> inscrire(@Valid @RequestBody InscriptionForm form) {
        boolean nouveau = service.inscrire(form.courriel());
        return Map.of(
                "ok", true,
                "nouveau", nouveau,
                "message", nouveau
                        ? "Merci ! Votre inscription a bien été prise en compte."
                        : "Vous êtes déjà inscrit(e) à notre lettre d'information.");
    }
}

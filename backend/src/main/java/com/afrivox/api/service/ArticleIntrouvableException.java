package com.afrivox.api.service;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Levée lorsqu'aucun article ne correspond au slug demandé.
 */
@ResponseStatus(HttpStatus.NOT_FOUND)
public class ArticleIntrouvableException extends RuntimeException {

    public ArticleIntrouvableException(String slug) {
        super("Aucun article trouvé pour le slug : " + slug);
    }
}

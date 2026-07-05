package com.afrivox.api.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * Vérifie le jeton d'administration présent dans l'en-tête « X-Admin-Token »
 * pour toutes les requêtes vers /api/admin/**. Simple mais suffisant pour
 * démarrer ; à renforcer (comptes, mots de passe hachés) pour un usage réel.
 */
@Component
public class InterceptorAdmin implements HandlerInterceptor {

    private final String jetonAttendu;

    public InterceptorAdmin(@Value("${afrivox.admin-token:afrivox-admin-2026}") String jeton) {
        this.jetonAttendu = jeton;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        // Les requêtes de pré-vérification CORS (OPTIONS) passent sans jeton.
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }
        String jeton = request.getHeader("X-Admin-Token");
        if (jetonAttendu.equals(jeton)) {
            return true;
        }
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        return false;
    }
}

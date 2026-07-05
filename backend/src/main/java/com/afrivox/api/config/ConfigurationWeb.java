package com.afrivox.api.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Configuration web : CORS (autorise le frontend Next.js) et enregistrement
 * de l'intercepteur d'administration sur /api/admin/**.
 */
@Configuration
public class ConfigurationWeb implements WebMvcConfigurer {

    @Value("${afrivox.frontend-origin:http://localhost:3000}")
    private String origineFrontend;

    private final InterceptorAdmin interceptorAdmin;

    public ConfigurationWeb(InterceptorAdmin interceptorAdmin) {
        this.interceptorAdmin = interceptorAdmin;
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(origineFrontend.split(","))
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(interceptorAdmin)
                .addPathPatterns("/api/admin/**");
    }
}

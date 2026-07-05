package com.afrivox.api.repository;

import com.afrivox.api.model.Collaborateur;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CollaborateurRepository extends JpaRepository<Collaborateur, Long> {
    long countByNom(String nom);
}

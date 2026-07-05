package com.afrivox.api.repository;

import com.afrivox.api.model.Abonne;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AbonneRepository extends JpaRepository<Abonne, Long> {
    boolean existsByCourrielIgnoreCase(String courriel);

    List<Abonne> findAllByOrderByDateInscriptionDesc();
}

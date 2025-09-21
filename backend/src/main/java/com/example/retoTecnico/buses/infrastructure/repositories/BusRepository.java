package com.example.retoTecnico.buses.infrastructure.repositories;

import com.example.retoTecnico.buses.domain.entities.Bus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BusRepository extends JpaRepository<Bus, Long> {

    @Query("SELECT b FROM Bus b JOIN FETCH b.brand")
    Page<Bus> findAllWithBrand(Pageable pageable);

    @Query("SELECT b FROM Bus b JOIN FETCH b.brand WHERE b.id = :id")
    Optional<Bus> findByIdWithBrand(Long id);

    Page<Bus> findByActiveTrue(Pageable pageable);

    boolean existsByPlate(String plate);
}
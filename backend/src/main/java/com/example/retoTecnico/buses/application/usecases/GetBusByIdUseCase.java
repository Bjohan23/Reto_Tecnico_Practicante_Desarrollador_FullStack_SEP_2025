package com.example.retoTecnico.buses.application.usecases;

import com.example.retoTecnico.buses.application.dto.BusResponseDto;
import com.example.retoTecnico.buses.infrastructure.repositories.BusRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class GetBusByIdUseCase {

    private final BusRepository busRepository;

    public GetBusByIdUseCase(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    public BusResponseDto execute(Long id) {
        return busRepository.findByIdWithBrand(id)
                .map(BusResponseDto::new)
                .orElseThrow(() -> new RuntimeException("Bus not found with id: " + id));
    }
}
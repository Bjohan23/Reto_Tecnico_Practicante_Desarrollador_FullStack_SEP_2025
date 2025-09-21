package com.example.retoTecnico.buses.application.usecases;

import com.example.retoTecnico.buses.application.dto.BusResponseDto;
import com.example.retoTecnico.buses.infrastructure.repositories.BusRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class GetAllBusesUseCase {

    private final BusRepository busRepository;

    public GetAllBusesUseCase(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    public Page<BusResponseDto> execute(Pageable pageable) {
        return busRepository.findAllWithBrand(pageable)
                .map(BusResponseDto::new);
    }
}
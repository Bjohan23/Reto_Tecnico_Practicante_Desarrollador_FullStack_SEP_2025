package com.example.retoTecnico.buses.infrastructure.web;

import com.example.retoTecnico.buses.application.dto.BusResponseDto;
import com.example.retoTecnico.buses.application.usecases.GetAllBusesUseCase;
import com.example.retoTecnico.buses.application.usecases.GetBusByIdUseCase;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/bus")
public class BusController {

    private final GetAllBusesUseCase getAllBusesUseCase;
    private final GetBusByIdUseCase getBusByIdUseCase;

    public BusController(GetAllBusesUseCase getAllBusesUseCase, GetBusByIdUseCase getBusByIdUseCase) {
        this.getAllBusesUseCase = getAllBusesUseCase;
        this.getBusByIdUseCase = getBusByIdUseCase;
    }

    @GetMapping
    public ResponseEntity<Page<BusResponseDto>> getAllBuses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase("desc")
            ? Sort.by(sortBy).descending()
            : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Page<BusResponseDto> buses = getAllBusesUseCase.execute(pageable);

        return ResponseEntity.ok(buses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BusResponseDto> getBusById(@PathVariable Long id) {
        BusResponseDto bus = getBusByIdUseCase.execute(id);
        return ResponseEntity.ok(bus);
    }
}
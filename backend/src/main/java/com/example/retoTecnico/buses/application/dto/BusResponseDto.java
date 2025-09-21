package com.example.retoTecnico.buses.application.dto;

import com.example.retoTecnico.buses.domain.entities.Bus;

import java.time.LocalDateTime;

public class BusResponseDto {
    private Long id;
    private Integer busNumber;
    private String plate;
    private LocalDateTime createdAt;
    private String characteristics;
    private String brandName;
    private Boolean active;

    public BusResponseDto() {}

    public BusResponseDto(Bus bus) {
        this.id = bus.getId();
        this.busNumber = bus.getBusNumber();
        this.plate = bus.getPlate();
        this.createdAt = bus.getCreatedAt();
        this.characteristics = bus.getCharacteristics();
        this.brandName = bus.getBrand() != null ? bus.getBrand().getName() : null;
        this.active = bus.getActive();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getBusNumber() {
        return busNumber;
    }

    public void setBusNumber(Integer busNumber) {
        this.busNumber = busNumber;
    }

    public String getPlate() {
        return plate;
    }

    public void setPlate(String plate) {
        this.plate = plate;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getCharacteristics() {
        return characteristics;
    }

    public void setCharacteristics(String characteristics) {
        this.characteristics = characteristics;
    }

    public String getBrandName() {
        return brandName;
    }

    public void setBrandName(String brandName) {
        this.brandName = brandName;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }
}
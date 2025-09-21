package com.example.retoTecnico.configuration;

import com.example.retoTecnico.auth.domain.entities.User;
import com.example.retoTecnico.auth.infrastructure.repositories.UserRepository;
import com.example.retoTecnico.buses.domain.entities.Brand;
import com.example.retoTecnico.buses.domain.entities.Bus;
import com.example.retoTecnico.buses.infrastructure.repositories.BrandRepository;
import com.example.retoTecnico.buses.infrastructure.repositories.BusRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    private final BrandRepository brandRepository;
    private final BusRepository busRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(BrandRepository brandRepository, BusRepository busRepository,
                          UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.brandRepository = brandRepository;
        this.busRepository = busRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        logger.info("🚀 Iniciando DataInitializer...");
        
        if (brandRepository.count() == 0) {
            logger.info("📊 Base de datos vacía. Insertando datos de ejemplo...");
            initializeUsers();
            initializeBrands();
            initializeBuses();
            logger.info("✅ Datos de ejemplo insertados correctamente!");
        } else {
            logger.info("📋 La base de datos ya contiene datos. Omitiendo inicialización.");
        }
    }

    private void initializeUsers() {
        logger.info("👥 Creando usuarios de ejemplo...");
        User admin = new User("admin", passwordEncoder.encode("admin123"));
        User demo = new User("demo", passwordEncoder.encode("demo123"));

        userRepository.save(admin);
        userRepository.save(demo);
        logger.info("✅ Usuarios creados: admin, demo");
    }

    private void initializeBrands() {
        logger.info("🏷️ Creando marcas de buses...");
        Brand volvo = new Brand("Volvo");
        Brand scania = new Brand("Scania");
        Brand mercedes = new Brand("Mercedes-Benz");
        Brand fiat = new Brand("Fiat");

        brandRepository.save(volvo);
        brandRepository.save(scania);
        brandRepository.save(mercedes);
        brandRepository.save(fiat);
        logger.info("✅ Marcas creadas: Volvo, Scania, Mercedes-Benz, Fiat");
    }

    private void initializeBuses() {
        logger.info("🚌 Creando buses de ejemplo...");
        Brand volvo = brandRepository.findByName("Volvo").orElseThrow();
        Brand scania = brandRepository.findByName("Scania").orElseThrow();
        Brand mercedes = brandRepository.findByName("Mercedes-Benz").orElseThrow();
        Brand fiat = brandRepository.findByName("Fiat").orElseThrow();

        Bus bus1 = new Bus(101, "ABC-123", "Bus de lujo con aire acondicionado, asientos reclinables", volvo);
        Bus bus2 = new Bus(102, "DEF-456", "Bus estándar para rutas urbanas", scania);
        Bus bus3 = new Bus(103, "GHI-789", "Bus turístico con panorámicos", mercedes);
        Bus bus4 = new Bus(104, "JKL-012", "Bus económico para transporte masivo", fiat);
        Bus bus5 = new Bus(105, "MNO-345", "Bus ejecutivo con wifi y entretenimiento", volvo);
        Bus bus6 = new Bus(106, "PQR-678", "Bus articulado para alta capacidad", scania);
        Bus bus7 = new Bus(107, "STU-901", "Bus híbrido ecológico", mercedes);
        Bus bus8 = new Bus(108, "VWX-234", "Bus escolar con sistema de seguridad", fiat);

        bus8.setActive(false); // Un bus inactivo para pruebas

        busRepository.save(bus1);
        busRepository.save(bus2);
        busRepository.save(bus3);
        busRepository.save(bus4);
        busRepository.save(bus5);
        busRepository.save(bus6);
        busRepository.save(bus7);
        busRepository.save(bus8);
        
        logger.info("✅ 8 buses creados (7 activos, 1 inactivo)");
    }
}
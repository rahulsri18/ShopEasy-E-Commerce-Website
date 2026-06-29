package com.example.demo.config;

import com.example.demo.model.Product;
import com.example.demo.model.User;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.HashSet;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // 1. Seed Users
        if (userRepository.count() == 0) {
            // Create Admin
            User admin = User.builder()
                    .username("admin")
                    .email("admin@shopeasy.com")
                    .password(passwordEncoder.encode("admin123"))
                    .roles(new HashSet<>(Arrays.asList("ROLE_USER", "ROLE_ADMIN")))
                    .build();
            userRepository.save(admin);

            // Create Standard User
            User user = User.builder()
                    .username("user")
                    .email("user@shopeasy.com")
                    .password(passwordEncoder.encode("user123"))
                    .roles(new HashSet<>(Arrays.asList("ROLE_USER")))
                    .build();
            userRepository.save(user);
        }

        // 2. Seed Products
        if (productRepository.count() == 0) {
            Product p1 = Product.builder()
                    .name("AeroSound Pro Headphones")
                    .description("Experience high-fidelity wireless sound, active noise cancellation, and a sleek modern aesthetic. Up to 40 hours of battery life.")
                    .price(new BigDecimal("199.99"))
                    .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60")
                    .category("Audio")
                    .stock(50)
                    .build();

            Product p2 = Product.builder()
                    .name("KeyChronos Mechanical Keyboard")
                    .description("Designed for enthusiasts. Premium hot-swappable switches, wireless connectivity, dynamic RGB lighting, and an aluminum frame.")
                    .price(new BigDecimal("129.50"))
                    .imageUrl("https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60")
                    .category("Peripherals")
                    .stock(30)
                    .build();

            Product p3 = Product.builder()
                    .name("ErgoZen Task Chair")
                    .description("Fully adjustable ergonomic chair with mesh back, adjustable lumbar support, 3D armrests, and dynamic tilt functionality.")
                    .price(new BigDecimal("349.99"))
                    .imageUrl("https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=500&auto=format&fit=crop&q=60")
                    .category("Furniture")
                    .stock(15)
                    .build();

            Product p4 = Product.builder()
                    .name("Horizon 34\" Ultra-Wide Monitor")
                    .description("Immersive curved gaming and productivity monitor. 4K resolution, 144Hz refresh rate, HDR1000, and USB-C single-cable connectivity.")
                    .price(new BigDecimal("599.99"))
                    .imageUrl("https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60")
                    .category("Displays")
                    .stock(20)
                    .build();

            Product p5 = Product.builder()
                    .name("ActivePulse Smart Watch")
                    .description("Track your fitness, sleep, heart rate, and notifications in style. 7-day battery life and water-resistant premium casing.")
                    .price(new BigDecimal("89.00"))
                    .imageUrl("https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60")
                    .category("Wearables")
                    .stock(100)
                    .build();

            productRepository.saveAll(Arrays.asList(p1, p2, p3, p4, p5));
        }
    }
}

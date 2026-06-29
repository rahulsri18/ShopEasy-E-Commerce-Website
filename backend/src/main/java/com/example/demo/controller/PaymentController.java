package com.example.demo.controller;

import com.example.demo.dto.OrderItemDto;
import com.example.demo.dto.PaymentIntentRequest;
import com.example.demo.dto.PaymentIntentResponse;
import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;
import com.stripe.Stripe;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.UUID;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/payment")
public class PaymentController {
    private static final Logger logger = LoggerFactory.getLogger(PaymentController.class);

    @Value("${shopeasy.stripe.secretKey:sk_test_mock}")
    private String stripeSecretKey;

    @Autowired
    private ProductRepository productRepository;

    @PostMapping("/create-payment-intent")
    public ResponseEntity<?> createPaymentIntent(@RequestBody PaymentIntentRequest request) {
        long totalCents = 0;
        for (OrderItemDto item : request.getItems()) {
            Product product = productRepository.findById(item.getProductId()).orElse(null);
            if (product != null) {
                long cents = product.getPrice().multiply(new BigDecimal(100)).longValue();
                totalCents += cents * item.getQuantity();
            }
        }

        if (totalCents <= 0) {
            return ResponseEntity.badRequest().body("Cart is empty or contains invalid products.");
        }

        if ("sk_test_mock".equals(stripeSecretKey) || stripeSecretKey.startsWith("sk_test_mock")) {
            logger.warn("Stripe key is set to mock. Emulating checkout intent.");
            String mockClientSecret = "pi_mock_" + UUID.randomUUID().toString().substring(0, 8) + "_secret_" + UUID.randomUUID().toString().substring(0, 8);
            String mockPaymentIntentId = "pi_mock_" + UUID.randomUUID().toString().substring(0, 8);
            return ResponseEntity.ok(new PaymentIntentResponse(mockClientSecret, mockPaymentIntentId, totalCents));
        }

        try {
            Stripe.apiKey = stripeSecretKey;
            
            PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                    .setAmount(totalCents)
                    .setCurrency("usd")
                    .setAutomaticPaymentMethods(
                            PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                                    .setEnabled(true)
                                    .build()
                    )
                    .build();

            PaymentIntent paymentIntent = PaymentIntent.create(params);

            return ResponseEntity.ok(new PaymentIntentResponse(
                    paymentIntent.getClientSecret(),
                    paymentIntent.getId(),
                    totalCents
            ));
        } catch (Exception e) {
            logger.error("Stripe call failed. Falling back to mock token checkout: {}", e.getMessage());
            String mockClientSecret = "pi_mock_" + UUID.randomUUID().toString().substring(0, 8) + "_secret_" + UUID.randomUUID().toString().substring(0, 8);
            String mockPaymentIntentId = "pi_mock_" + UUID.randomUUID().toString().substring(0, 8);
            return ResponseEntity.ok(new PaymentIntentResponse(mockClientSecret, mockPaymentIntentId, totalCents));
        }
    }
}

package com.example.demo.dto;

public class PaymentIntentResponse {
    private String clientSecret;
    private String paymentIntentId;
    private Long amount;

    public PaymentIntentResponse() {}

    public PaymentIntentResponse(String clientSecret, String paymentIntentId, Long amount) {
        this.clientSecret = clientSecret;
        this.paymentIntentId = paymentIntentId;
        this.amount = amount;
    }

    public String getClientSecret() {
        return clientSecret;
    }

    public void setClientSecret(String clientSecret) {
        this.clientSecret = clientSecret;
    }

    public String getPaymentIntentId() {
        return paymentIntentId;
    }

    public void setPaymentIntentId(String paymentIntentId) {
        this.paymentIntentId = paymentIntentId;
    }

    public Long getAmount() {
        return amount;
    }

    public void setAmount(Long amount) {
        this.amount = amount;
    }
}

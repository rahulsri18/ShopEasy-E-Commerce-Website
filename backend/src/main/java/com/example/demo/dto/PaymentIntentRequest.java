package com.example.demo.dto;

import java.util.List;

public class PaymentIntentRequest {
    private List<OrderItemDto> items;

    public PaymentIntentRequest() {}

    public PaymentIntentRequest(List<OrderItemDto> items) {
        this.items = items;
    }

    public List<OrderItemDto> getItems() {
        return items;
    }

    public void setItems(List<OrderItemDto> items) {
        this.items = items;
    }
}

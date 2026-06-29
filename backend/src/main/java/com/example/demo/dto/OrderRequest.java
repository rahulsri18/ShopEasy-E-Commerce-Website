package com.example.demo.dto;

import java.util.List;

public class OrderRequest {
    private String shippingAddress;
    private String stripePaymentIntentId;
    private List<OrderItemDto> items;

    public OrderRequest() {}

    public OrderRequest(String shippingAddress, String stripePaymentIntentId, List<OrderItemDto> items) {
        this.shippingAddress = shippingAddress;
        this.stripePaymentIntentId = stripePaymentIntentId;
        this.items = items;
    }

    public String getShippingAddress() {
        return shippingAddress;
    }

    public void setShippingAddress(String shippingAddress) {
        this.shippingAddress = shippingAddress;
    }

    public String getStripePaymentIntentId() {
        return stripePaymentIntentId;
    }

    public void setStripePaymentIntentId(String stripePaymentIntentId) {
        this.stripePaymentIntentId = stripePaymentIntentId;
    }

    public List<OrderItemDto> getItems() {
        return items;
    }

    public void setItems(List<OrderItemDto> items) {
        this.items = items;
    }
}

package org.example.springbootpaymentgatewayrazorpay.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class CreateOrderRequest {
    private BigDecimal amount;
    private String currency = "INR";
    private List<OrderItemRequest> items;
}
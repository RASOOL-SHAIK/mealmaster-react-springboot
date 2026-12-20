package org.example.springbootpaymentgatewayrazorpay.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class OrderItemRequest {
    private String mealId;
    private String mealName;
    private String mealThumb;
    private int quantity = 1;
    private BigDecimal price;
}
package org.example.springbootpaymentgatewayrazorpay.dto;

import lombok.Data;

@Data
public class VerifyRequest {
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private String razorpaySignature;
}
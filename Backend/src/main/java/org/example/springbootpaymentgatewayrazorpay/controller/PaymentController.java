package org.example.springbootpaymentgatewayrazorpay.controller;

import org.example.springbootpaymentgatewayrazorpay.dto.CreateOrderRequest;
import org.example.springbootpaymentgatewayrazorpay.dto.OrderItemRequest;
import org.example.springbootpaymentgatewayrazorpay.dto.VerifyRequest;
import org.example.springbootpaymentgatewayrazorpay.entity.MealOrder;
import org.example.springbootpaymentgatewayrazorpay.entity.OrderItem;
import org.example.springbootpaymentgatewayrazorpay.service.RazorpayService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final RazorpayService razorpayService;

    public PaymentController(RazorpayService razorpayService) {
        this.razorpayService = razorpayService;
    }

    // ====================================================================================
    // PART 0: HEALTH CHECK (for frontend pre-warm on page load)
    // ====================================================================================
    @GetMapping("/health")
    public ResponseEntity<?> health() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "timestamp", System.currentTimeMillis()
        ));
    }

    // ====================================================================================
    // PART 1: CREATE ORDER
    // ====================================================================================
    @PostMapping("/order")
    public ResponseEntity<?> createOrder(@RequestBody CreateOrderRequest req) {
        try {
            MealOrder mealOrder = new MealOrder();
            List<OrderItem> items = new ArrayList<>();

            if (req.getItems() != null) {
                for (OrderItemRequest dtoItem : req.getItems()) {
                    OrderItem item = new OrderItem();

                    item.setMealId(dtoItem.getMealId());
                    item.setMealName(dtoItem.getMealName());
                    item.setMealThumb(dtoItem.getMealThumb());
                    item.setQuantity(dtoItem.getQuantity());
                    item.setPrice(dtoItem.getPrice());

                    items.add(item);
                }
            }

            Map<String, Object> response = razorpayService.createOrder(
                    req.getAmount(),
                    req.getCurrency(),
                    mealOrder,
                    items
            );

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", e.getMessage()));
        }
    }

    // ====================================================================================
    // PART 2: VERIFY PAYMENT
    // ====================================================================================
    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody VerifyRequest req) {
        try {
            Map<String, Object> result = razorpayService.verifyPayment(
                    req.getRazorpayOrderId(),
                    req.getRazorpayPaymentId(),
                    req.getRazorpaySignature()
            );

            if (Boolean.TRUE.equals(result.get("success"))) {
                return ResponseEntity.ok(result);
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    // ====================================================================================
    // PART 3: MARK ORDER AS FAILED
    // ====================================================================================
    @PostMapping("/order/fail")
    public ResponseEntity<?> markOrderFailed(@RequestBody Map<String, String> body) {
        try {
            String razorpayOrderId = body.get("razorpayOrderId");
            razorpayService.markAsFailed(razorpayOrderId);
            return ResponseEntity.ok(Map.of("status", "FAILED"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", e.getMessage()));
        }
    }
}
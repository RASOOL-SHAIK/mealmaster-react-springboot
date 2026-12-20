//package org.example.springbootpaymentgatewayrazorpay.controller;
//
//import com.razorpay.RazorpayException;
//import org.example.springbootpaymentgatewayrazorpay.service.RazorpayService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.HashMap;
//import java.util.Map;
//
//@RestController
//@RequestMapping("/api/payments")
//@CrossOrigin(origins = "*")
//public class PaymentController {
//
//    // field injection
////    @Autowired
////    private RazorpayService razorpayService;
//
//    // constructor injection
//    private final RazorpayService razorpayService;
//
//    public PaymentController(RazorpayService razorpayService) {
//        this.razorpayService = razorpayService;
//    }
//    // ========== CREATE ORDER ENDPOINT ==========
//    @PostMapping("/create-order")
//    public ResponseEntity<?> createOrder(@RequestParam int amount, @RequestParam String currency) {
//        try {
//            System.out.println("=== CREATE ORDER REQUEST ===");
//            System.out.println("Amount: " + amount);
//            System.out.println("Currency: " + currency);
//
//            String order = razorpayService.createOrder(amount, currency, "receipt_" + System.currentTimeMillis());
//
//            System.out.println("Order Response: " + order);
//            System.out.println("============================");
//
//            return ResponseEntity.ok(order);
//        } catch (RazorpayException e) {
//            System.err.println("Order creation failed: " + e.getMessage());
//            e.printStackTrace();
//            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                    .body(Map.of("error", e.getMessage()));
//        } catch (Exception e) {
//            System.err.println("Unexpected error: " + e.getMessage());
//            e.printStackTrace();
//            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                    .body(Map.of("error", "An unexpected error occurred: " + e.getMessage()));
//        }
//    }
//
//
//}

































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
@CrossOrigin(origins = "*")
public class PaymentController {

    private final RazorpayService razorpayService;

    public PaymentController(RazorpayService razorpayService) {
        this.razorpayService = razorpayService;
    }

    // ====================================================================================
    // PART 1: CREATE ORDER
    // ====================================================================================
    @PostMapping("/order")
    public ResponseEntity<?> createOrder(@RequestBody CreateOrderRequest req) {
        try {
            // -------------------------------------------------------------------------
            // STEP 1: CREATE BLANK DATABASE ENTITIES
            // -------------------------------------------------------------------------
            // Jackson automatically converted the incoming JSON into a CreateOrderRequest (DTO).
            // But our database CANNOT save a DTO. It only accepts Entities (MealOrder, OrderItem).
            // So we create a blank 'MealOrder' (the parent) and an empty list for 'OrderItem' (the children).
            MealOrder mealOrder = new MealOrder();
            List<OrderItem> items = new ArrayList<>();

            // -------------------------------------------------------------------------
            // STEP 2: MANUAL MAPPING (DTO -> ENTITY)
            // -------------------------------------------------------------------------
            // Jackson does NOT know about our database. It only knows the DTO.
            // So we must manually copy the data from the DTO using getters,
            // and paste it into the Entity using setters.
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

            // -------------------------------------------------------------------------
            // STEP 3: HANDOVER TO THE SERVICE
            // -------------------------------------------------------------------------
            // The Controller is just a translator. It hands the raw amount, the blank
            // parent Entity (mealOrder), and the list of child Entities (items) to the Service.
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
            // -------------------------------------------------------------------------
            // WHY IS THIS METHOD SO SHORT?
            // -------------------------------------------------------------------------
            // In the 'create-order' method, we had to do heavy mapping because we were
            // converting complex nested objects (List of Items).
            // For verification, the DTO only has 3 simple Strings. We just pass those
            // 3 Strings directly to the Service. The Service will fetch the order from MySQL.

            Map<String, Object> result = razorpayService.verifyPayment(
                    req.getRazorpayOrderId(),
                    req.getRazorpayPaymentId(),
                    req.getRazorpaySignature()
            );

            if (Boolean.TRUE.equals(result.get("success"))) {
                return ResponseEntity.ok(result); // 200 OK
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result); // 400 Bad Request
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    // ====================================================================================
    // PART 3: MARK ORDER AS FAILED
    // ====================================================================================
    // This endpoint is called by the frontend when the user closes the Razorpay popup
    // or if their card is declined. It tells the backend to update the DB to FAILED.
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
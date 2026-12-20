//package org.example.springbootpaymentgatewayrazorpay.service;
//
//import com.razorpay.Order;
//import com.razorpay.RazorpayClient;
//import com.razorpay.RazorpayException;
//import com.razorpay.Utils;
//import org.json.JSONObject;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.stereotype.Service;
//
//import javax.crypto.Mac;
//import javax.crypto.spec.SecretKeySpec;
//import java.nio.charset.StandardCharsets;
//import java.util.Base64;
//
//@Service
//public class RazorpayService {
//
//    @Value("${razorpay.api.key}")
//    private String apiKey;
//
//    @Value("${razorpay.api.secret}")
//    private String apiSecret;
//
//    public String createOrder(int amount, String currency, String receiptId) throws RazorpayException {
//        RazorpayClient razorpayClient = new RazorpayClient(apiKey, apiSecret);
//        JSONObject orderRequest = new JSONObject();
//
//        orderRequest.put("amount", amount * 100); // by default razorpay take amnt as paise so we're multiplying with 100 to convert into rupees.
//        orderRequest.put("currency", currency);
//        orderRequest.put("receipt", receiptId);
//        orderRequest.put("payment_capture", 1);
//
//        Order order = razorpayClient.orders.create(orderRequest);
//        return order.toString();
//    }
//
//
//
//
//}
























package org.example.springbootpaymentgatewayrazorpay.service;

import com.razorpay.Order;
import com.razorpay.Payment;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;
import org.example.springbootpaymentgatewayrazorpay.entity.MealOrder;
import org.example.springbootpaymentgatewayrazorpay.entity.OrderItem;
import org.example.springbootpaymentgatewayrazorpay.enums.OrderStatus;
import org.example.springbootpaymentgatewayrazorpay.repository.OrderRepository;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Service
public class RazorpayService {

    @Value("${razorpay.api.key}")
    private String apiKey;

    @Value("${razorpay.api.secret}")
    private String apiSecret;

    private final OrderRepository orderRepo;

    public RazorpayService(OrderRepository orderRepo) {
        this.orderRepo = orderRepo;
    }

    private RazorpayClient client() throws RazorpayException {
        return new RazorpayClient(apiKey, apiSecret);
    }

    // ====================================================================================
    // PART 1: CREATE ORDER
    // ====================================================================================
    public Map<String, Object> createOrder(BigDecimal amount, String currency, MealOrder mealOrder, List<OrderItem> items) throws RazorpayException {

        // 1. Generate a unique receipt ID for our internal tracking
        String receipt = "receipt_" + System.currentTimeMillis();

        // 2. Create a JSON object to send to Razorpay
        JSONObject req = new JSONObject();

        // Razorpay requires the amount in "paise". Multiply by 100 to convert Rupees to Paise.
        req.put("amount", amount.multiply(BigDecimal.valueOf(100)).intValue());
        req.put("currency", currency);
        req.put("receipt", receipt);
        req.put("payment_capture", 1); // 1 means "auto-capture the payment immediately"

        // 3. Send the request to Razorpay's servers
        // It returns Razorpay's Order object containing the secure order_id (e.g., "order_xyz123")
        Order rzpOrder = client().orders.create(req);

        // 4. Fill the blank Entity (passed from Controller) with Razorpay data
        mealOrder.setRazorpayOrderId(rzpOrder.get("id").toString());
        mealOrder.setReceipt(receipt);
        mealOrder.setStatus(OrderStatus.CREATED); // Initially CREATED, not PAID yet
        mealOrder.setTotalAmount(amount);

        // 5. Link the ordered meals to this specific order
        if (items != null) {
            for (OrderItem item : items) {
                item.setOrder(mealOrder); // Tell the child item: "You belong to this order"
                mealOrder.getItems().add(item); // Add to the parent's list
            }
        }

        // 6. Save to MySQL! (Cascade will save the items automatically)
        orderRepo.save(mealOrder);

        // 7. Return the necessary data back to the Controller (which sends it to React)
        return Map.of(
                "id", rzpOrder.get("id").toString(),
                "amount", Integer.parseInt(rzpOrder.get("amount").toString()),
                "currency", rzpOrder.get("currency").toString(),
                "dbOrderId", mealOrder.getId()
        );
    }

    // ====================================================================================
    // PART 2: VERIFY PAYMENT
    // ====================================================================================
    public Map<String, Object> verifyPayment(String orderId, String paymentId, String signature) throws RazorpayException {

        // 1. Cryptographic Verification
        // We combine the 3 strings into a JSON object and pass it to Razorpay's Utils class.
        // This does the complex math to prove the signature wasn't faked.
        boolean signatureOk = Utils.verifyPaymentSignature(
                new JSONObject().put("razorpay_order_id", orderId)
                        .put("razorpay_payment_id", paymentId)
                        .put("razorpay_signature", signature),
                apiSecret
        );

        // 2. Find the Order in our Database using the Razorpay Order ID
        var opt = orderRepo.findByRazorpayOrderId(orderId);
        if (opt.isEmpty()) {
            return Map.of("success", false, "error", "Order not found");
        }
        MealOrder mealOrder = opt.get();

        // 3. Handle Invalid Signatures (Security Check Failed)
        if (!signatureOk) {
            mealOrder.setStatus(OrderStatus.FAILED); // Update DB to FAILED
            orderRepo.save(mealOrder);
            return Map.of("success", false, "error", "Invalid signature");
        }

        // 4. Double-Check with Razorpay (Ensure it was actually paid and amount matches)
        Payment payment = client().payments.fetch(paymentId);
        String status = payment.get("status").toString();

        // Razorpay returns amounts in paise, so we convert to int for comparison
        int paidAmount = Integer.parseInt(payment.get("amount").toString());
        int expectedPaise = mealOrder.getTotalAmount().multiply(BigDecimal.valueOf(100)).intValue();

        // Check status AND amount
        if (!("captured".equals(status) || "authorized".equals(status)) || paidAmount != expectedPaise) {
            mealOrder.setStatus(OrderStatus.FAILED);
            orderRepo.save(mealOrder);
            return Map.of("success", false, "error", "Payment not captured or amount mismatch");
        }

        // 5. SUCCESS! Update the Database to PAID
        mealOrder.setRazorpayPaymentId(paymentId);
        mealOrder.setRazorpaySignature(signature);
        mealOrder.setStatus(OrderStatus.PAID);
        orderRepo.save(mealOrder);

        // 6. Return receipt details to the Frontend
        return Map.of(
                "success", true,
                "orderId", mealOrder.getId(),
                "status", "PAID",
                "amount", mealOrder.getTotalAmount().toString(),
                "method", payment.get("method") != null ? payment.get("method").toString().toUpperCase() : "UNKNOWN",
                "timestamp", System.currentTimeMillis()
        );
    }

    // ====================================================================================
    // PART 3: MARK ORDER AS FAILED
    // ====================================================================================
    public void markAsFailed(String orderId) {
        // 1. Find the order in the database
        var opt = orderRepo.findByRazorpayOrderId(orderId);

        if (opt.isPresent()) {
            MealOrder mealOrder = opt.get();

            // 2. Only update if it hasn't already been marked as PAID
            // (This prevents a successful payment from being overwritten if the frontend glitches)
            if (mealOrder.getStatus() == OrderStatus.CREATED) {
                mealOrder.setStatus(OrderStatus.FAILED);
                orderRepo.save(mealOrder);
            }
        }
    }
}
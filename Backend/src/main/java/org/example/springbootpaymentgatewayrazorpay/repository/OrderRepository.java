package org.example.springbootpaymentgatewayrazorpay.repository;

import org.example.springbootpaymentgatewayrazorpay.entity.MealOrder; // ✅ Import changed
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<MealOrder, Long> { // ✅ Type changed
    Optional<MealOrder> findByRazorpayOrderId(String razorpayOrderId);
}
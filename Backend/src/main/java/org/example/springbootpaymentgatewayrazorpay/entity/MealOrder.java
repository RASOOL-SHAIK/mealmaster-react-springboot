package org.example.springbootpaymentgatewayrazorpay.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.example.springbootpaymentgatewayrazorpay.enums.OrderStatus;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "orders") // Keep the DB table name as "orders"
public class MealOrder { // ✅ Renamed

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String razorpayOrderId;
    private String razorpayPaymentId;
    private String razorpaySignature;
    private String receipt;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    private BigDecimal totalAmount;

    // ✅ Automatically sets the time when the row is first inserted
    @CreationTimestamp
    private LocalDateTime createdAt;

    // ✅ Automatically updates the time every time the row is updated
    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();


}
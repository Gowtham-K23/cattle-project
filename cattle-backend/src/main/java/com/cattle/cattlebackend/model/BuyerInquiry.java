package com.cattle.cattlebackend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "buyer_inquiries")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BuyerInquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "listing_id", nullable = false)
    private Listing listing;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "buyer_id", nullable = false)
    private User buyer;

    // Buyer contact details submitted at time of inquiry
    private String buyerName;

    private String buyerPhone;

    private String buyerAddress;

    private String buyerState;

    private LocalDateTime inquiredAt;

    @PrePersist
    public void prePersist() {
        this.inquiredAt = LocalDateTime.now();
    }
}
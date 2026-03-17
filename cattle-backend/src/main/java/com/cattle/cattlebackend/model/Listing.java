package com.cattle.cattlebackend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "listings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Listing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "seller_id", nullable = false)
    private User seller;

    // Mock ML results
    @Column(nullable = false)
    private String breedType;

    @Column(nullable = false)
    private String animalType; // CATTLE or BUFFALO

    private Double accuracyScore; // e.g. 91.5

    private Boolean isHealthy; // true if accuracy >= 85

    // Seller filled details
    private String description;

    private Double price;

    private String imageUrl; // local file path

    @Enumerated(EnumType.STRING)
    private ListingStatus status;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        if (this.status == null) this.status = ListingStatus.ACTIVE;
    }

    public enum ListingStatus {
        ACTIVE, INACTIVE, PENDING
    }
}
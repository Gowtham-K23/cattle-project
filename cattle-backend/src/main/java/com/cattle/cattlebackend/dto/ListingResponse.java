// ListingResponse.java  — sent to both seller and buyer
package com.cattle.cattlebackend.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
public class ListingResponse {
    private Long id;
    private String breedType;
    private String animalType;
    private Double accuracyScore;
    private Boolean isHealthy;
    private String description;
    private Double price;
    private String imageUrl;
    private String status;

    // Seller info
    private String sellerName;
    private String sellerPhone;
    private String sellerAddress;
    private String sellerState;
    private String sellerCountry;
    private String sellerEmail;

    private LocalDateTime createdAt;
}
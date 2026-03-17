// PublishListingRequest.java  — seller fills after healthy result
package com.cattle.cattlebackend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class PublishListingRequest {

    @NotBlank
    private String breedType;

    @NotBlank
    private String animalType;

    @NotNull
    private Double accuracyScore;

    @NotBlank
    private String imageUrl;

    private String description;

    @NotNull
    @Min(0)
    private Double price;
}
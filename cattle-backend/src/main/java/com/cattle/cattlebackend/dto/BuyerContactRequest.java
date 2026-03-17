// BuyerContactRequest.java
package com.cattle.cattlebackend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class BuyerContactRequest {

    @NotNull
    private Long listingId;

    @NotBlank
    private String buyerName;

    @NotBlank
    private String buyerPhone;

    private String buyerAddress;

    private String buyerState;
}
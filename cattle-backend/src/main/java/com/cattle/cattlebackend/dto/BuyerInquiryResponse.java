// BuyerInquiryResponse.java
package com.cattle.cattlebackend.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
public class BuyerInquiryResponse {
    private Long id;
    private String buyerName;
    private String buyerPhone;
    private String buyerAddress;
    private String buyerState;
    private Long listingId;
    private String breedType;
    private String sellerName;
    private String sellerPhone;
    private LocalDateTime inquiredAt;
}
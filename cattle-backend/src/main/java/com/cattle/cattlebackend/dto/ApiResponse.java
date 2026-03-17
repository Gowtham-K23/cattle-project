// ApiResponse.java  (generic success/error wrapper)
package com.cattle.cattlebackend.dto;

import lombok.*;

@Data
@AllArgsConstructor
public class ApiResponse {
    private boolean success;
    private String message;
}
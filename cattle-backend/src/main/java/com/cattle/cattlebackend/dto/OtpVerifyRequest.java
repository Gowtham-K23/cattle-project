// OtpVerifyRequest.java
package com.cattle.cattlebackend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class OtpVerifyRequest {

    @Email
    @NotBlank
    private String email;

    @NotBlank
    private String otp;
}
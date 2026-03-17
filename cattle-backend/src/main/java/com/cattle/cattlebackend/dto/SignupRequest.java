// SignupRequest.java
package com.cattle.cattlebackend.dto;

import com.cattle.cattlebackend.model.User;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class SignupRequest {

    @NotBlank
    private String name;

    @Email
    @NotBlank
    private String email;

    @NotBlank
    @Size(min = 6)
    private String password;

    @NotNull
    private User.Role role;

    private Integer age;

    private User.Gender gender;

    private String phoneNumber;

    private String address;

    private String state;

    private String city;

    private String country;
}
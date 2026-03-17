package com.cattle.cattlebackend.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
public class ProfileResponse {
    private Long id;
    private String name;
    private String email;
    private String role;
    private Integer age;
    private String gender;
    private String phoneNumber;
    private String address;
    private String city;
    private String state;
    private String country;
    private String avatarUrl;
    private LocalDateTime createdAt;
}
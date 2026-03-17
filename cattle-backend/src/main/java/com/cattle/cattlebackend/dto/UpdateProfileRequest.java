package com.cattle.cattlebackend.dto;

import lombok.Data;

@Data
public class UpdateProfileRequest {
    private String name;
    private String phoneNumber;
    private String address;
    private String city;
    private String state;
    private String country;
    private Integer age;
}
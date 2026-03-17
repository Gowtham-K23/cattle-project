package com.cattle.cattlebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;

@Data
@AllArgsConstructor
public class MLResultResponse {
    private String breedType;
    private String animalType;
    private double accuracyScore;
    private boolean healthy;
    private List<String> precautions;
    private String imageUrl;
}
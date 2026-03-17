package com.cattle.cattlebackend.controller;

import com.cattle.cattlebackend.dto.*;
import com.cattle.cattlebackend.service.SellerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/seller")
@RequiredArgsConstructor
public class SellerController {

    private final SellerService sellerService;

    // POST /api/seller/upload  (multipart: image + animalType)
    @PostMapping("/upload")
    public ResponseEntity<MLResultResponse> upload(
            Principal principal,
            @RequestParam("image") MultipartFile image,
            @RequestParam("animalType") String animalType) {

        MLResultResponse result = sellerService.uploadAndPredict(
                principal.getName(), image, animalType);
        return ResponseEntity.ok(result);
    }

    // POST /api/seller/publish
    @PostMapping("/publish")
    public ResponseEntity<ListingResponse> publish(
            Principal principal,
            @Valid @RequestBody PublishListingRequest request) {

        ListingResponse response = sellerService.publishListing(
                principal.getName(), request);
        return ResponseEntity.ok(response);
    }

    // GET /api/seller/listings  — seller's own listings
    @GetMapping("/listings")
    public ResponseEntity<List<ListingResponse>> myListings(
            Principal principal) {

        return ResponseEntity.ok(
                sellerService.getMyListings(principal.getName()));
    }
}
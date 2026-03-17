package com.cattle.cattlebackend.controller;

import com.cattle.cattlebackend.dto.*;
import com.cattle.cattlebackend.service.BuyerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/buyer")
@RequiredArgsConstructor
public class BuyerController {

    private final BuyerService buyerService;

    // GET /api/buyer/listings
    @GetMapping("/listings")
    public ResponseEntity<List<ListingResponse>> getAllListings() {
        return ResponseEntity.ok(buyerService.getAllHealthyListings());
    }

    // GET /api/buyer/listings/{id}
    @GetMapping("/listings/{id}")
    public ResponseEntity<ListingResponse> getListing(
            @PathVariable Long id) {
        return ResponseEntity.ok(buyerService.getListingById(id));
    }

    // POST /api/buyer/contact
    @PostMapping("/contact")
    public ResponseEntity<ApiResponse> contact(
            Principal principal,
            @Valid @RequestBody BuyerContactRequest request) {
        return ResponseEntity.ok(
                buyerService.contactSeller(principal.getName(), request));
    }

    // GET /api/buyer/my-inquiries
    @GetMapping("/my-inquiries")
    public ResponseEntity<List<BuyerInquiryResponse>> myInquiries(
            Principal principal) {
        return ResponseEntity.ok(
                buyerService.getMyInquiries(principal.getName()));
    }
}
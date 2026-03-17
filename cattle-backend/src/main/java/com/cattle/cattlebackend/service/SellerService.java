package com.cattle.cattlebackend.service;

import com.cattle.cattlebackend.dto.*;
import com.cattle.cattlebackend.mock.MockMLService;
import com.cattle.cattlebackend.mock.MockMLService.MockMLResult;
import com.cattle.cattlebackend.model.*;
import com.cattle.cattlebackend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SellerService {

    private final ListingRepository      listingRepository;
    private final UserRepository         userRepository;
    private final NotificationRepository notificationRepository;
    private final MockMLService          mockMLService;
    private final FileStorageService     fileStorageService;

    // Step 1 — Upload image → get mock ML result
    public MLResultResponse uploadAndPredict(String email,
                                             MultipartFile image,
                                             String animalType) {
        // Save image to local disk
        String fileName = fileStorageService.saveImage(image);
        String imageUrl = "uploads/" + fileName;

        // Run mock ML
        MockMLResult result = mockMLService.predict(animalType);

        return new MLResultResponse(
                result.breedType,
                result.animalType,
                result.accuracyScore,
                result.healthy,        // ← fixed (was result.isHealthy)
                result.precautions,
                imageUrl
        );
    }

    // Step 2 — Publish listing (only if healthy)
    public ListingResponse publishListing(String email,
                                          PublishListingRequest request) {
        User seller = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Seller not found."));

        Listing listing = Listing.builder()
                .seller(seller)
                .breedType(request.getBreedType())
                .animalType(request.getAnimalType())
                .accuracyScore(request.getAccuracyScore())
                .isHealthy(true)
                .description(request.getDescription())
                .price(request.getPrice())
                .imageUrl(request.getImageUrl())
                .status(Listing.ListingStatus.ACTIVE)
                .build();

        listingRepository.save(listing);

        // In-app notification for seller
        Notification notification = Notification.builder()
                .user(seller)
                .message("Your listing for " + request.getBreedType()
                        + " has been published successfully!")
                .type("LISTING_PUBLISHED")
                .isRead(false)
                .build();
        notificationRepository.save(notification);

        return mapToResponse(listing);
    }

    // Get all listings by this seller
    public List<ListingResponse> getMyListings(String email) {
        User seller = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Seller not found."));

        return listingRepository.findBySeller(seller)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Helper — map Listing entity to ListingResponse DTO
    public ListingResponse mapToResponse(Listing listing) {
        User seller = listing.getSeller();
        return ListingResponse.builder()
                .id(listing.getId())
                .breedType(listing.getBreedType())
                .animalType(listing.getAnimalType())
                .accuracyScore(listing.getAccuracyScore())
                .isHealthy(listing.getIsHealthy())
                .description(listing.getDescription())
                .price(listing.getPrice())
                .imageUrl("http://localhost:8080/" + listing.getImageUrl())
                .status(listing.getStatus().name())
                .sellerName(seller.getName())
                .sellerPhone(seller.getPhoneNumber())
                .sellerAddress(seller.getAddress())
                .sellerState(seller.getState())
                .sellerCountry(seller.getCountry())
                .sellerEmail(seller.getEmail())
                .createdAt(listing.getCreatedAt())
                .build();
    }
}
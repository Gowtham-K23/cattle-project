package com.cattle.cattlebackend.service;

import com.cattle.cattlebackend.dto.*;
import com.cattle.cattlebackend.model.*;
import com.cattle.cattlebackend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BuyerService {

    private final ListingRepository      listingRepository;
    private final UserRepository         userRepository;
    private final BuyerInquiryRepository buyerInquiryRepository;
    private final NotificationRepository notificationRepository;
    private final OtpService             otpService;
    private final SellerService          sellerService;

    // GET all healthy active listings for buyer dashboard
    public List<ListingResponse> getAllHealthyListings() {
        return listingRepository
                .findByIsHealthyTrueAndStatus(Listing.ListingStatus.ACTIVE)
                .stream()
                .map(sellerService::mapToResponse)
                .collect(Collectors.toList());
    }

    // GET single listing detail
    public ListingResponse getListingById(Long listingId) {
        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new RuntimeException("Listing not found."));
        return sellerService.mapToResponse(listing);
    }

    // POST buyer contacts seller
    public ApiResponse contactSeller(String buyerEmail,
                                     BuyerContactRequest request) {

        User buyer = userRepository.findByEmail(buyerEmail)
                .orElseThrow(() -> new RuntimeException("Buyer not found."));

        Listing listing = listingRepository.findById(request.getListingId())
                .orElseThrow(() -> new RuntimeException("Listing not found."));

        User seller = listing.getSeller();

        // Save inquiry
        BuyerInquiry inquiry = BuyerInquiry.builder()
                .listing(listing)
                .buyer(buyer)
                .buyerName(request.getBuyerName())
                .buyerPhone(request.getBuyerPhone())
                .buyerAddress(request.getBuyerAddress())
                .buyerState(request.getBuyerState())
                .build();
        buyerInquiryRepository.save(inquiry);

        // In-app notification for seller
        Notification notification = Notification.builder()
                .user(seller)
                .message("New inquiry from " + request.getBuyerName()
                        + " for your " + listing.getBreedType() + " listing!")
                .type("BUYER_INQUIRY")
                .isRead(false)
                .build();
        notificationRepository.save(notification);

        // Email notification to seller
        otpService.sendBuyerNotificationEmail(
                seller.getEmail(),
                seller.getName(),
                request.getBuyerName(),
                request.getBuyerPhone(),
                listing.getBreedType()
        );

        return new ApiResponse(true,
                "Request sent! The seller will contact you soon.");
    }

    // GET buyer's own inquiries
    public List<BuyerInquiryResponse> getMyInquiries(String buyerEmail) {
        User buyer = userRepository.findByEmail(buyerEmail)
                .orElseThrow(() -> new RuntimeException("Buyer not found."));

        return buyerInquiryRepository.findByBuyer(buyer)
                .stream()
                .map(this::mapToInquiryResponse)
                .collect(Collectors.toList());
    }

    private BuyerInquiryResponse mapToInquiryResponse(BuyerInquiry inquiry) {
        return BuyerInquiryResponse.builder()
                .id(inquiry.getId())
                .buyerName(inquiry.getBuyerName())
                .buyerPhone(inquiry.getBuyerPhone())
                .buyerAddress(inquiry.getBuyerAddress())
                .buyerState(inquiry.getBuyerState())
                .listingId(inquiry.getListing().getId())
                .breedType(inquiry.getListing().getBreedType())
                .sellerName(inquiry.getListing().getSeller().getName())
                .sellerPhone(inquiry.getListing().getSeller().getPhoneNumber())
                .inquiredAt(inquiry.getInquiredAt())
                .build();
    }
}
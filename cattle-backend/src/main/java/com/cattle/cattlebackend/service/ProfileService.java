package com.cattle.cattlebackend.service;

import com.cattle.cattlebackend.dto.*;
import com.cattle.cattlebackend.model.User;
import com.cattle.cattlebackend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final UserRepository         userRepository;
    private final ListingRepository      listingRepository;
    private final BuyerInquiryRepository buyerInquiryRepository;
    private final NotificationRepository notificationRepository;
    private final FileStorageService     fileStorageService;

    // GET profile
    public ProfileResponse getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found."));
        return mapToResponse(user);
    }

    // UPDATE profile
    public ProfileResponse updateProfile(String email,
                                         UpdateProfileRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found."));

        if (request.getName()        != null) user.setName(request.getName());
        if (request.getPhoneNumber() != null) user.setPhoneNumber(request.getPhoneNumber());
        if (request.getAddress()     != null) user.setAddress(request.getAddress());
        if (request.getCity()        != null) user.setCity(request.getCity());
        if (request.getState()       != null) user.setState(request.getState());
        if (request.getCountry()     != null) user.setCountry(request.getCountry());
        if (request.getAge()         != null) user.setAge(request.getAge());

        userRepository.save(user);
        return mapToResponse(user);
    }

    // UPLOAD avatar
    public ProfileResponse uploadAvatar(String email, MultipartFile file) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found."));

        String fileName = fileStorageService.saveImage(file);
        user.setAvatarUrl("uploads/" + fileName);
        userRepository.save(user);

        return mapToResponse(user);
    }

    // DELETE account permanently
    public ApiResponse deleteAccount(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found."));

        // Delete related data first
        notificationRepository.deleteAll(
                notificationRepository.findByUserOrderByCreatedAtDesc(user));

        if (user.getRole() == User.Role.SELLER) {
            listingRepository.deleteAll(
                    listingRepository.findBySeller(user));
        }

        if (user.getRole() == User.Role.BUYER) {
            buyerInquiryRepository.deleteAll(
                    buyerInquiryRepository.findByBuyer(user));
        }

        userRepository.delete(user);

        return new ApiResponse(true,
                "Account deleted permanently.");
    }

    // Helper
    private ProfileResponse mapToResponse(User user) {
        return ProfileResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .age(user.getAge())
                .gender(user.getGender() != null
                        ? user.getGender().name() : null)
                .phoneNumber(user.getPhoneNumber())
                .address(user.getAddress())
                .city(user.getCity())
                .state(user.getState())
                .country(user.getCountry())
                .avatarUrl(user.getAvatarUrl() != null
                        ? "http://localhost:8080/" + user.getAvatarUrl()
                        : null)
                .createdAt(user.getCreatedAt())
                .build();
    }
}
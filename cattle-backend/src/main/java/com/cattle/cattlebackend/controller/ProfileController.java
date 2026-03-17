package com.cattle.cattlebackend.controller;

import com.cattle.cattlebackend.dto.*;
import com.cattle.cattlebackend.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.security.Principal;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    // GET /api/profile
    @GetMapping
    public ResponseEntity<ProfileResponse> getProfile(Principal principal) {
        return ResponseEntity.ok(
                profileService.getProfile(principal.getName()));
    }

    // PUT /api/profile
    @PutMapping
    public ResponseEntity<ProfileResponse> updateProfile(
            Principal principal,
            @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(
                profileService.updateProfile(principal.getName(), request));
    }

    // POST /api/profile/avatar
    @PostMapping("/avatar")
    public ResponseEntity<ProfileResponse> uploadAvatar(
            Principal principal,
            @RequestParam("avatar") MultipartFile file) {
        return ResponseEntity.ok(
                profileService.uploadAvatar(principal.getName(), file));
    }

    // DELETE /api/profile
    @DeleteMapping
    public ResponseEntity<ApiResponse> deleteAccount(Principal principal) {
        return ResponseEntity.ok(
                profileService.deleteAccount(principal.getName()));
    }
}
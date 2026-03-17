package com.cattle.cattlebackend.service;

import com.cattle.cattlebackend.config.JwtUtil;
import com.cattle.cattlebackend.dto.*;
import com.cattle.cattlebackend.model.User;
import com.cattle.cattlebackend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final OtpService otpService;

    public ApiResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered.");
        }

        String otp = otpService.generateOtp();

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .age(request.getAge())
                .gender(request.getGender())
                .phoneNumber(request.getPhoneNumber())
                .address(request.getAddress())
                .state(request.getState())
                .city(request.getCity())
                .country(request.getCountry())
                .otp(otp)
                .otpExpiry(LocalDateTime.now().plusMinutes(10))
                .verified(false)
                .build();

        userRepository.save(user);
        otpService.sendOtpEmail(user.getEmail(), otp);

        return new ApiResponse(true,
                "Account created! Check your email for the OTP.");
    }

    public ApiResponse verifyOtp(OtpVerifyRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found."));

        if (user.isVerified()) {
            return new ApiResponse(true, "Already verified. Please sign in.");
        }

        if (!user.getOtp().equals(request.getOtp())) {
            throw new RuntimeException("Invalid OTP.");
        }

        if (LocalDateTime.now().isAfter(user.getOtpExpiry())) {
            throw new RuntimeException("OTP expired. Please sign up again.");
        }

        user.setVerified(true);
        user.setOtp(null);
        user.setOtpExpiry(null);
        userRepository.save(user);

        return new ApiResponse(true, "Email verified! You can now sign in.");
    }

    public AuthResponse signin(SigninRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password."));

        if (!user.isVerified()) {
            throw new RuntimeException("Please verify your email first.");
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password.");
        }

        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new AuthResponse(
                token,
                user.getRole().name(),
                user.getName(),
                user.getEmail(),
                user.getId()
        );
    }

    public ApiResponse forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("No account found with this email."));

        if (!user.isVerified()) {
            throw new RuntimeException(
                    "Account not verified. Please verify your email first.");
        }

        String otp = otpService.generateOtp();
        user.setOtp(otp);
        user.setOtpExpiry(LocalDateTime.now().plusMinutes(10));
        userRepository.save(user);

        otpService.sendForgotPasswordEmail(user.getEmail(), otp);

        return new ApiResponse(true,
                "Password reset OTP sent! Check your Mailtrap inbox.");
    }

    public ApiResponse resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("No account found with this email."));

        if (user.getOtp() == null) {
            throw new RuntimeException(
                    "No OTP requested. Please use Forgot Password first.");
        }

        if (!user.getOtp().equals(request.getOtp())) {
            throw new RuntimeException("Invalid OTP. Please try again.");
        }

        if (LocalDateTime.now().isAfter(user.getOtpExpiry())) {
            throw new RuntimeException(
                    "OTP expired. Please request a new one.");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setOtp(null);
        user.setOtpExpiry(null);
        userRepository.save(user);

        return new ApiResponse(true,
                "Password reset successful! You can now sign in.");
    }
}
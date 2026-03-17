package com.cattle.cattlebackend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Service
@RequiredArgsConstructor
public class OtpService {

    private final JavaMailSender mailSender;

    public String generateOtp() {
        SecureRandom random = new SecureRandom();
        int otp = 100000 + random.nextInt(900000); // 6-digit OTP
        return String.valueOf(otp);
    }

    public void sendOtpEmail(String toEmail, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Your CattleTrade OTP Verification Code");
        message.setText(
                "Hello!\n\n" +
                        "Your OTP for CattleTrade account verification is:\n\n" +
                        "  " + otp + "\n\n" +
                        "This OTP is valid for 10 minutes.\n" +
                        "Do not share this with anyone.\n\n" +
                        "Team CattleTrade"
        );
        mailSender.send(message);
    }

    public void sendBuyerNotificationEmail(String sellerEmail,
                                           String sellerName,
                                           String buyerName,
                                           String buyerPhone,
                                           String breedType) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(sellerEmail);
        message.setSubject("New Buyer Inquiry — CattleTrade");
        message.setText(
                "Hello " + sellerName + ",\n\n" +
                        "A buyer is interested in your listing!\n\n" +
                        "Buyer Name    : " + buyerName + "\n" +
                        "Buyer Phone   : " + buyerPhone + "\n" +
                        "Breed Enquired: " + breedType + "\n\n" +
                        "Please log in to CattleTrade to view full details.\n\n" +
                        "Team CattleTrade"
        );
        mailSender.send(message);
    }

    public void sendForgotPasswordEmail(String toEmail, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("CattleTrade — Password Reset OTP");
        message.setText(
                "Hello!\n\n" +
                        "You requested to reset your CattleTrade password.\n\n" +
                        "Your OTP is:\n\n" +
                        "  " + otp + "\n\n" +
                        "This OTP is valid for 10 minutes.\n" +
                        "If you did not request this, please ignore this email.\n\n" +
                        "Team CattleTrade"
        );
        mailSender.send(message);
    }
}
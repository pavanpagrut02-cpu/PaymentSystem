package com.payflow.user.controller;

import com.payflow.user.dto.ApiResponse;
import com.payflow.user.dto.UserProfileDto;
import com.payflow.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Tag(name = "User", description = "User profile operations")
@SecurityRequirement(name = "bearerAuth")
public class UserController {

    private final UserService userService;

    @GetMapping("/profile")
    @Operation(summary = "Get the authenticated user's profile")
    public ResponseEntity<ApiResponse<UserProfileDto>> getProfile(
            @AuthenticationPrincipal UserDetails userDetails) {
        UserProfileDto profile = userService.getProfile(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success("Profile retrieved successfully", profile));
    }

    @GetMapping("/{userId}")
    @Operation(summary = "Get a user profile by ID (internal use)")
    public ResponseEntity<ApiResponse<UserProfileDto>> getUserById(
            @PathVariable UUID userId) {
        UserProfileDto profile = userService.getProfileById(userId);
        return ResponseEntity.ok(ApiResponse.success("User retrieved successfully", profile));
    }
}

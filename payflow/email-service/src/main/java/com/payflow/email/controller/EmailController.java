package com.payflow.email.controller;

import com.payflow.email.dto.ApiResponse;
import com.payflow.email.dto.TransactionEmailRequest;
import com.payflow.email.service.EmailService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/email")
@RequiredArgsConstructor
@Tag(name = "Email Service", description = "Sends transaction notification emails")
public class EmailController {

    private final EmailService emailService;

    /**
     * Accepts a full transaction context and dispatches HTML emails to
     * both the sender and the receiver.
     */
    @PostMapping("/transaction")
    @Operation(
            summary = "Send transaction emails",
            description = "Dispatches a rich HTML email to both sender and receiver " +
                          "containing complete transaction details and current account balances."
    )
    public ResponseEntity<ApiResponse<Void>> sendTransactionEmail(
            @Valid @RequestBody TransactionEmailRequest request) {

        log.info("Received email dispatch request: txnId={}, type={}, status={}",
                request.getTransactionId(), request.getType(), request.getStatus());

        emailService.sendTransactionEmails(request);

        return ResponseEntity.ok(ApiResponse.ok(
                "Transaction emails dispatched successfully to " +
                request.getSenderEmail() + " and " + request.getReceiverEmail()));
    }

    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Returns service status")
    public ResponseEntity<ApiResponse<String>> health() {
        return ResponseEntity.ok(ApiResponse.ok("Email Service is running", "UP"));
    }
}

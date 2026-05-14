package com.payflow.email.service;

import com.payflow.email.dto.TransactionEmailRequest;

public interface EmailService {

    /**
     * Sends transaction notification emails to both sender and receiver.
     * The method is non-blocking safe: implementations must not propagate
     * mail exceptions to the caller.
     *
     * @param request full transaction context
     */
    void sendTransactionEmails(TransactionEmailRequest request);
}

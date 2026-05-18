package com.payflow.email.service.impl;

import com.payflow.email.dto.TransactionEmailRequest;
import com.payflow.email.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;

    @Value("${app.mail.from}")
    private String fromAddress;

    @Value("${app.mail.from-name:PayFlow}")
    private String fromName;

    private static final DateTimeFormatter DATE_FMT =
            DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a", Locale.ENGLISH);

    @Override
    public void sendTransactionEmails(TransactionEmailRequest request) {
        sendToSender(request);
        sendToReceiver(request);
    }

    private void sendToSender(TransactionEmailRequest req) {
        String subject = buildSubjectForSender(req);
        Context ctx = buildSenderContext(req);
        dispatchHtmlEmail(req.getSenderEmail(), req.getSenderName(), subject, "transaction-email", ctx);
    }

    private String buildSubjectForSender(TransactionEmailRequest req) {
        return switch (req.getType().toUpperCase()) {
            case "SEND"    -> "SUCCESS".equalsIgnoreCase(req.getStatus())
                    ? "PayFlow - Money Sent Successfully"
                    : "PayFlow - Payment Failed";
            case "RECEIVE" -> "PayFlow - Money Received";
            case "REFUND"  -> "PayFlow - Refund Processed";
            case "TOP_UP", "TOPUP" -> "PayFlow - Wallet Topped Up";
            default        -> "PayFlow - Transaction Update";
        };
    }

    private Context buildSenderContext(TransactionEmailRequest req) {
        Context ctx = new Context(Locale.ENGLISH);
        ctx.setVariable("recipientName",    req.getSenderName());
        ctx.setVariable("role",             "sender");
        ctx.setVariable("transactionType",  humanReadableType(req.getType()));
        ctx.setVariable("status",           req.getStatus());
        ctx.setVariable("statusClass",      statusCssClass(req.getStatus()));
        ctx.setVariable("amount",           formatAmount(req.getAmount(), req.getCurrency()));
        ctx.setVariable("currency",         req.getCurrency());
        ctx.setVariable("description",      req.getDescription() != null ? req.getDescription() : "-");
        ctx.setVariable("transactionId",    req.getTransactionId().toString());
        ctx.setVariable("referenceId",      req.getReferenceId() != null ? req.getReferenceId().toString() : "-");
        ctx.setVariable("transactionDate",  req.getTransactionDate().format(DATE_FMT));
        ctx.setVariable("counterpartLabel", "To");
        ctx.setVariable("counterpartName",  req.getReceiverName());
        ctx.setVariable("balanceAfter",
                req.getSenderBalanceAfter() != null
                        ? formatAmount(req.getSenderBalanceAfter(), req.getCurrency()) : null);
        ctx.setVariable("headlineMessage",  buildSenderHeadline(req));
        return ctx;
    }

    private String buildSenderHeadline(TransactionEmailRequest req) {
        boolean success = "SUCCESS".equalsIgnoreCase(req.getStatus());
        return switch (req.getType().toUpperCase()) {
            case "SEND" -> success
                    ? "Your payment of " + formatAmount(req.getAmount(), req.getCurrency()) + " to " + req.getReceiverName() + " was successful."
                    : "Your payment of " + formatAmount(req.getAmount(), req.getCurrency()) + " to " + req.getReceiverName() + " failed.";
            case "REFUND"  -> "A refund of " + formatAmount(req.getAmount(), req.getCurrency()) + " has been processed to your account.";
            case "TOP_UP", "TOPUP" -> "Your wallet has been credited with " + formatAmount(req.getAmount(), req.getCurrency()) + ".";
            default -> "A transaction of " + formatAmount(req.getAmount(), req.getCurrency()) + " was processed.";
        };
    }

    private void sendToReceiver(TransactionEmailRequest req) {
        // TOP_UP has no separate receiver – sender == receiver, skip duplicate
        String type = req.getType().toUpperCase();
        if ((type.equals("TOP_UP") || type.equals("TOPUP"))
                && req.getSenderEmail().equalsIgnoreCase(req.getReceiverEmail())) {
            log.debug("Skipping receiver email for TOP_UP (same address as sender)");
            return;
        }
        log.info("Dispatching receiver email to {} for txnId={}", req.getReceiverEmail(), req.getTransactionId());
        String subject = buildSubjectForReceiver(req);
        Context ctx = buildReceiverContext(req);
        dispatchHtmlEmail(req.getReceiverEmail(), req.getReceiverName(), subject, "transaction-email", ctx);
    }

    private String buildSubjectForReceiver(TransactionEmailRequest req) {
        return switch (req.getType().toUpperCase()) {
            case "SEND"   -> "PayFlow - You Received Money";
            case "REFUND" -> "PayFlow - Refund Credited to Your Account";
            default       -> "PayFlow - Transaction Update";
        };
    }

    private Context buildReceiverContext(TransactionEmailRequest req) {
        Context ctx = new Context(Locale.ENGLISH);
        ctx.setVariable("recipientName",    req.getReceiverName());
        ctx.setVariable("role",             "receiver");
        ctx.setVariable("transactionType",  humanReadableType(req.getType()));
        ctx.setVariable("status",           req.getStatus());
        ctx.setVariable("statusClass",      statusCssClass(req.getStatus()));
        ctx.setVariable("amount",           formatAmount(req.getAmount(), req.getCurrency()));
        ctx.setVariable("currency",         req.getCurrency());
        ctx.setVariable("description",      req.getDescription() != null ? req.getDescription() : "-");
        ctx.setVariable("transactionId",    req.getTransactionId().toString());
        ctx.setVariable("referenceId",      req.getReferenceId() != null ? req.getReferenceId().toString() : "-");
        ctx.setVariable("transactionDate",  req.getTransactionDate().format(DATE_FMT));
        ctx.setVariable("counterpartLabel", "From");
        ctx.setVariable("counterpartName",  req.getSenderName());
        ctx.setVariable("balanceAfter",
                req.getReceiverBalanceAfter() != null
                        ? formatAmount(req.getReceiverBalanceAfter(), req.getCurrency()) : null);
        ctx.setVariable("headlineMessage",
                "You received " + formatAmount(req.getAmount(), req.getCurrency()) + " from " + req.getSenderName() + ".");
        return ctx;
    }

    private void dispatchHtmlEmail(String toEmail, String toName, String subject,
                                    String templateName, Context ctx) {
        try {
            MimeMessage mime = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mime, true, "UTF-8");
            helper.setFrom(fromAddress, fromName);
            helper.setTo(toEmail);
            helper.setSubject(subject);
            String html = templateEngine.process(templateName, ctx);
            helper.setText(html, true);
            mailSender.send(mime);
            log.info("Transaction email sent to {} [subject={}]", toEmail, subject);
        } catch (MessagingException | MailException | java.io.UnsupportedEncodingException ex) {
            log.error("Failed to send email to {}: {}", toEmail, ex.getMessage());
        }
    }

    private String formatAmount(BigDecimal amount, String currency) {
        if (amount == null) return "N/A";
        String symbol = "INR".equalsIgnoreCase(currency) ? "Rs." : currency + " ";
        return symbol + String.format("%,.2f", amount);
    }

    private String humanReadableType(String type) {
        return switch (type.toUpperCase()) {
            case "SEND"            -> "Money Transfer (Sent)";
            case "RECEIVE"         -> "Money Transfer (Received)";
            case "REFUND"          -> "Refund";
            case "TOP_UP", "TOPUP" -> "Wallet Top-Up";
            default                -> type;
        };
    }

    private String statusCssClass(String status) {
        return switch (status.toUpperCase()) {
            case "SUCCESS"  -> "status-success";
            case "FAILED"   -> "status-failed";
            case "PENDING"  -> "status-pending";
            case "REFUNDED" -> "status-refunded";
            default         -> "status-default";
        };
    }
}

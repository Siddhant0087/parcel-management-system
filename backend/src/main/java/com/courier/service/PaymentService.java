package com.courier.service;

import com.courier.dto.PaymentRequest;
import com.courier.dto.InvoiceResponse;
import com.courier.dto.InvoiceData;
import com.courier.model.Booking;
import com.courier.model.Payment;
import com.courier.model.TransactionStatus;
import com.courier.model.TransactionType;
import com.courier.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.UUID;
import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private PdfService pdfService;

    public Payment processPayment(Booking booking, PaymentRequest request) {
        System.out.println("=== PaymentService Debug ===");
        System.out.println("Processing payment for booking: " + booking.getBookingId());
        System.out.println("Card number: " + request.getCardNumber());
        
        // Validate card details (simplified validation)
        if (!isValidCardNumber(request.getCardNumber()) || 
            !isValidExpiryDate(request.getExpiryDate()) || 
            !isValidCVV(request.getCvv())) {
            System.out.println("Invalid card details");
            throw new RuntimeException("Invalid card details");
        }

        // Check for demo error card
        if ("4000000000000002".equals(request.getCardNumber())) {
            System.out.println("Demo error card detected");
            throw new RuntimeException("Insufficient funds");
        }

        System.out.println("Creating payment record...");
        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setPaymentId("PAY" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        payment.setTransactionId("TXN" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        payment.setTransactionAmount(booking.getParcelServiceCost());
        payment.setTransactionDate(LocalDateTime.now());
        payment.setTransactionType(TransactionType.CREDIT);
        payment.setTransactionStatus(TransactionStatus.SUCCESS);
        payment.setCardNumber(maskCardNumber(request.getCardNumber()));
        payment.setCardholderName(request.getCardholderName());

        Payment savedPayment = paymentRepository.save(payment);
        System.out.println("Payment saved with ID: " + savedPayment.getPaymentId());
        System.out.println("Payment booking ID: " + savedPayment.getBooking().getBookingId());
        
        // Verify the payment was saved correctly
        Payment verifiedPayment = paymentRepository.findByPaymentId(savedPayment.getPaymentId())
            .orElseThrow(() -> new RuntimeException("Payment was not saved correctly"));
        System.out.println("Payment verification successful: " + verifiedPayment.getPaymentId());
        
        return savedPayment;
    }

    public InvoiceResponse generateInvoice(String bookingId) {
        System.out.println("=== PaymentService.generateInvoice ===");
        System.out.println("Looking for payment with booking ID: " + bookingId);
        
        // First, list all payments for debugging
        listAllPayments();
        
        try {
            // First check if booking exists
            System.out.println("Checking if booking exists...");
            
            Payment payment = paymentRepository.findByBooking_BookingId(bookingId)
                .orElseThrow(() -> {
                    System.out.println("Payment not found for booking ID: " + bookingId);
                    System.out.println("Available payments:");
                    List<Payment> allPayments = paymentRepository.findAll();
                    for (Payment p : allPayments) {
                        System.out.println("Payment ID: " + p.getPaymentId() + 
                                         ", Booking ID: " + (p.getBooking() != null ? p.getBooking().getBookingId() : "NULL"));
                    }
                    return new RuntimeException("Payment not found for booking ID: " + bookingId);
                });

            System.out.println("Payment found: " + payment.getPaymentId());
            System.out.println("Transaction ID: " + payment.getTransactionId());
            
            Booking booking = payment.getBooking();
            if (booking == null) {
                System.out.println("ERROR: Booking is null in payment");
                return new InvoiceResponse(false, "Booking data not found", null);
            }
            
            System.out.println("Booking found: " + booking.getBookingId());
            System.out.println("Receiver: " + booking.getReceiverName());
            
            InvoiceData invoiceData = new InvoiceData(
                booking.getBookingId(),
                payment.getPaymentId(),
                payment.getTransactionId(),
                "INV" + booking.getBookingId(),
                booking.getReceiverName(),
                booking.getReceiverAddress(),
                booking.getReceiverPin(),
                booking.getReceiverMobile(),
                booking.getPickupName(),
                booking.getPickupAddress(),
                booking.getParcelWeightInGram(),
                booking.getParcelContentsDescription(),
                booking.getParcelDeliveryType().toString(),
                booking.getParcelPackingPreference().toString(),
                booking.getParcelPickupTime(),
                booking.getParcelDropoffTime(),
                booking.getParcelServiceCost(),
                payment.getTransactionDate()
            );

            System.out.println("Invoice data created successfully");
            return new InvoiceResponse(true, "Invoice generated successfully", invoiceData);
        } catch (Exception e) {
            System.out.println("Error generating invoice: " + e.getMessage());
            e.printStackTrace();
            return new InvoiceResponse(false, "Invoice generation failed: " + e.getMessage(), null);
        }
    }

    public byte[] downloadInvoicePdf(String bookingId) {
        Payment payment = paymentRepository.findByBooking_BookingId(bookingId)
            .orElseThrow(() -> new RuntimeException("Payment not found"));

        Booking booking = payment.getBooking();
        
        InvoiceData invoiceData = new InvoiceData(
            booking.getBookingId(),
            payment.getPaymentId(),
            payment.getTransactionId(),
            "INV" + booking.getBookingId(),
            booking.getReceiverName(),
            booking.getReceiverAddress(),
            booking.getReceiverPin(),
            booking.getReceiverMobile(),
            booking.getPickupName(),
            booking.getPickupAddress(),
            booking.getParcelWeightInGram(),
            booking.getParcelContentsDescription(),
            booking.getParcelDeliveryType().toString(),
            booking.getParcelPackingPreference().toString(),
            booking.getParcelPickupTime(),
            booking.getParcelDropoffTime(),
            booking.getParcelServiceCost(),
            payment.getTransactionDate()
        );

        return pdfService.generateInvoicePdf(invoiceData);
    }

    // Debug method to list all payments
    public void listAllPayments() {
        System.out.println("=== Listing All Payments ===");
        List<Payment> payments = paymentRepository.findAll();
        System.out.println("Total payments in database: " + payments.size());
        for (Payment payment : payments) {
            System.out.println("Payment ID: " + payment.getPaymentId() + 
                             ", Booking ID: " + payment.getBooking().getBookingId() + 
                             ", Transaction ID: " + payment.getTransactionId());
        }
    }

    // Method to check if payment exists for a booking
    public boolean checkPaymentExists(String bookingId) {
        System.out.println("=== Checking Payment Exists ===");
        System.out.println("Looking for payment with booking ID: " + bookingId);
        
        try {
            Optional<Payment> payment = paymentRepository.findByBooking_BookingId(bookingId);
            boolean exists = payment.isPresent();
            System.out.println("Payment exists for booking " + bookingId + ": " + exists);
            if (exists) {
                System.out.println("Payment ID: " + payment.get().getPaymentId());
                System.out.println("Transaction ID: " + payment.get().getTransactionId());
            }
            return exists;
        } catch (Exception e) {
            System.out.println("Error checking payment existence: " + e.getMessage());
            return false;
        }
    }

    private boolean isValidCardNumber(String cardNumber) {
        return cardNumber != null && cardNumber.replaceAll("\\s", "").length() == 16;
    }

    private boolean isValidExpiryDate(String expiryDate) {
        // Simple validation - can be enhanced
        return expiryDate != null && expiryDate.matches("\\d{2}/\\d{2}");
    }

    private boolean isValidCVV(String cvv) {
        return cvv != null && cvv.matches("\\d{3,4}");
    }

    private String maskCardNumber(String cardNumber) {
        if (cardNumber == null || cardNumber.length() < 4) return "****";
        return "****-****-****-" + cardNumber.substring(cardNumber.length() - 4);
    }
} 
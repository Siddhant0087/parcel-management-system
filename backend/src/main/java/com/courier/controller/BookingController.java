package com.courier.controller;

import com.courier.dto.BookingRequest;
import com.courier.dto.BookingResponse;
import com.courier.dto.BookingPage;
import com.courier.model.Booking;
import com.courier.model.Customer;
import com.courier.model.ParcelStatus;
import com.courier.service.AuthService;
import com.courier.service.BookingService;
import com.courier.util.CostCalculator;
import com.courier.util.JwtUtil;
import com.courier.util.PasswordUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;
import java.util.List;
import java.util.ArrayList;
import com.courier.model.UserRole;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:4200")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordUtil passwordUtil;

    @PostMapping
    public ResponseEntity<BookingResponse> createBooking(@Valid @RequestBody BookingRequest request,
                                                       @RequestHeader("Authorization") String token) {
        try {
            System.out.println("=== Customer Booking Request Started ===");
            
            // Extract customer ID from JWT token
            String email = jwtUtil.extractEmail(token.replace("Bearer ", ""));
            String role = jwtUtil.extractRole(token.replace("Bearer ", ""));
            Long userId = jwtUtil.extractUserId(token.replace("Bearer ", ""));
            
            System.out.println("Extracted email: " + email);
            System.out.println("Extracted role: " + role);
            System.out.println("Extracted userId: " + userId);
            
            // Check if this is a customer booking
            if (!"CUSTOMER".equals(role)) {
                System.out.println("Error: Only customers can create bookings. Role: " + role);
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Only customers can create bookings", null));
            }
            
            // Try to find customer by email first, then by unique ID
            Customer customer = authService.getCustomerByEmail(email);
            if (customer == null) {
                // Try to find by unique ID if email lookup fails
                System.out.println("Customer not found by email, trying unique ID lookup...");
                // For now, we'll use the email as unique ID since the JWT contains email
                // In a real scenario, we'd need to extract unique ID from JWT or modify the token structure
                customer = authService.getCustomerByEmail(email);
            }
            
            System.out.println("Customer found: " + (customer != null ? customer.getCustomerName() : "null"));
            
            if (customer == null) {
                System.out.println("Customer not found");
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Customer not found", null));
            }

            // Calculate service cost
            System.out.println("Calculating service cost...");
            double serviceCost = CostCalculator.calculateServiceCost(
                request.getParcelWeightInGram(),
                request.getParcelDeliveryType(),
                request.getParcelPackingPreference(),
                false // isOfficerBooking = false for customer bookings
            );
            System.out.println("Service cost calculated: " + serviceCost);

            // Create booking
            System.out.println("Creating booking object...");
            Booking booking = new Booking();
            booking.setCustomer(customer);
            booking.setReceiverName(request.getReceiverName());
            booking.setReceiverAddress(request.getReceiverAddress());
            booking.setReceiverPin(request.getReceiverPin());
            booking.setReceiverMobile(request.getReceiverMobile());
            booking.setPickupName(request.getPickupName());
            booking.setPickupAddress(request.getPickupAddress());
            booking.setParcelWeightInGram(request.getParcelWeightInGram());
            booking.setParcelContentsDescription(request.getParcelContentsDescription());
            booking.setParcelDeliveryType(request.getParcelDeliveryType());
            booking.setParcelPackingPreference(request.getParcelPackingPreference());
            booking.setParcelPickupTime(request.getParcelPickupTime());
            booking.setParcelDropoffTime(request.getParcelDropoffTime());
            booking.setParcelServiceCost(BigDecimal.valueOf(serviceCost));
            booking.setParcelPaymentTime(LocalDateTime.now());
            booking.setParcelStatus(ParcelStatus.NEW);
            
            // Note: bookingId is auto-generated in the Booking constructor
            // No need to set it manually

            System.out.println("Booking object created, saving...");
            Booking savedBooking = bookingService.createBooking(booking);
            System.out.println("Booking saved successfully with ID: " + savedBooking.getBookingId());
            
            BookingResponse response = new BookingResponse(
                true,
                "Booking created successfully",
                savedBooking
            );
            
            System.out.println("=== Booking Request Completed Successfully ===");
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.out.println("=== Booking Request Failed ===");
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new BookingResponse(false, "Booking failed: " + e.getMessage(), null));
        }
    }

    @PostMapping("/officer")
    public ResponseEntity<BookingResponse> createOfficerBooking(@Valid @RequestBody BookingRequest request,
                                                              @RequestHeader("Authorization") String token) {
        try {
            System.out.println("=== Officer Booking Request Started ===");
            
            // Extract officer ID from JWT token
            String email = jwtUtil.extractEmail(token.replace("Bearer ", ""));
            String role = jwtUtil.extractRole(token.replace("Bearer ", ""));
            Long userId = jwtUtil.extractUserId(token.replace("Bearer ", ""));
            
            System.out.println("Extracted email: " + email);
            System.out.println("Extracted role: " + role);
            System.out.println("Extracted userId: " + userId);
            
            // Check if this is an officer booking
            if (!"OFFICER".equals(role)) {
                System.out.println("Error: Only officers can create officer bookings. Role: " + role);
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Only officers can create officer bookings", null));
            }
            
            // Try to find officer by email first, then by unique ID
            Customer officer = authService.getCustomerByEmail(email);
            if (officer == null) {
                System.out.println("Officer not found by email, trying unique ID lookup...");
                officer = authService.getCustomerByEmail(email);
            }
            
            System.out.println("Officer found: " + (officer != null ? officer.getCustomerName() : "null"));
            
            if (officer == null) {
                System.out.println("Officer not found");
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Officer not found", null));
            }

            // Handle customer information for the booking
            Customer customerForBooking = null;
            
            // If customer information is provided, try to find or create the customer
            if (request.getCustomerEmail() != null && !request.getCustomerEmail().trim().isEmpty()) {
                System.out.println("Customer email provided: " + request.getCustomerEmail());
                
                // Try to find existing customer by email
                customerForBooking = authService.getCustomerByEmail(request.getCustomerEmail());
                
                if (customerForBooking == null) {
                    System.out.println("Customer not found by email, creating new customer...");
                    
                    // Create new customer for this booking
                    customerForBooking = new Customer();
                    customerForBooking.setCustomerName(request.getCustomerName());
                    customerForBooking.setEmail(request.getCustomerEmail());
                    customerForBooking.setMobileNumber(request.getCustomerMobile());
                    customerForBooking.setRole(UserRole.CUSTOMER);
                    customerForBooking.setAddress("Address to be updated");
                    customerForBooking.setCountryCode("+91");
                    
                    // Set default values for required fields
                    String defaultPassword = "TemporaryPassword123!"; // Default password for officer-created customers
                    String hashedPassword = passwordUtil.encode(defaultPassword);
                    customerForBooking.setPassword(hashedPassword);
                    customerForBooking.setGetUpdatesVia("EMAIL"); // Default preference
                    
                    // Save the new customer
                    try {
                        customerForBooking = authService.saveCustomer(customerForBooking);
                        System.out.println("New customer created with ID: " + customerForBooking.getId());
                    } catch (Exception e) {
                        System.out.println("Error creating new customer: " + e.getMessage());
                        return ResponseEntity.badRequest()
                            .body(new BookingResponse(false, "Failed to create customer: " + e.getMessage(), null));
                    }
                } else {
                    System.out.println("Existing customer found: " + customerForBooking.getCustomerName());
                }
            } else {
                // If no customer information provided, use the officer as the customer
                System.out.println("No customer information provided, using officer as customer");
                customerForBooking = officer;
            }

            // Calculate service cost with admin fee
            System.out.println("Calculating service cost with admin fee...");
            double serviceCost = CostCalculator.calculateServiceCost(
                request.getParcelWeightInGram(),
                request.getParcelDeliveryType(),
                request.getParcelPackingPreference(),
                true // isOfficerBooking = true for officer bookings (includes admin fee)
            );
            System.out.println("Service cost calculated with admin fee: " + serviceCost);

            // Create booking
            System.out.println("Creating booking object...");
            Booking booking = new Booking();
            booking.setCustomer(customerForBooking); // Use the customer for this booking
            booking.setReceiverName(request.getReceiverName());
            booking.setReceiverAddress(request.getReceiverAddress());
            booking.setReceiverPin(request.getReceiverPin());
            booking.setReceiverMobile(request.getReceiverMobile());
            booking.setPickupName(request.getPickupName());
            booking.setPickupAddress(request.getPickupAddress());
            booking.setParcelWeightInGram(request.getParcelWeightInGram());
            booking.setParcelContentsDescription(request.getParcelContentsDescription());
            booking.setParcelDeliveryType(request.getParcelDeliveryType());
            booking.setParcelPackingPreference(request.getParcelPackingPreference());
            booking.setParcelPickupTime(request.getParcelPickupTime());
            booking.setParcelDropoffTime(request.getParcelDropoffTime());
            booking.setParcelServiceCost(BigDecimal.valueOf(serviceCost));
            booking.setParcelStatus(ParcelStatus.BOOKED);
            
            // Generate unique booking ID
            String bookingId = "BK" + System.currentTimeMillis();
            booking.setBookingId(bookingId);
            
            System.out.println("Booking created with ID: " + bookingId);
            
            // Save booking
            Booking savedBooking = bookingService.createBooking(booking);
            
            if (savedBooking != null) {
                System.out.println("Booking saved successfully");
                return ResponseEntity.ok(new BookingResponse(true, "Booking created successfully", savedBooking));
            } else {
                System.out.println("Failed to save booking");
                return ResponseEntity.status(500)
                    .body(new BookingResponse(false, "Failed to create booking", null));
            }
            
        } catch (Exception e) {
            System.err.println("Error creating officer booking: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500)
                .body(new BookingResponse(false, "Failed to create booking: " + e.getMessage(), null));
        }
    }

    @GetMapping("/officer")
    public ResponseEntity<BookingPage> getOfficerBookings(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            System.out.println("=== Officer Bookings Request ===");
            System.out.println("Page: " + page + ", Size: " + size);

            BookingPage bookings = bookingService.getAllBookingsPaginated(page, size);
            
            System.out.println("Found " + bookings.getContent().size() + " bookings");
            System.out.println("Total elements: " + bookings.getTotalElements());
            
            return ResponseEntity.ok(bookings);
            
        } catch (Exception e) {
            System.out.println("Error in officer bookings: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/list-all")
    public ResponseEntity<String> listAllBookings() {
        System.out.println("=== List All Bookings ===");
        
        try {
            List<Booking> allBookings = bookingService.getAllBookings();
            System.out.println("Total bookings found: " + allBookings.size());
            
            StringBuilder result = new StringBuilder();
            result.append("Total bookings: ").append(allBookings.size()).append("\n");
            
            for (Booking booking : allBookings) {
                result.append("Booking ID: ").append(booking.getBookingId())
                      .append(", Customer: ").append(booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null")
                      .append(", Status: ").append(booking.getParcelStatus())
                      .append("\n");
            }
            
            return ResponseEntity.ok(result.toString());
        } catch (Exception e) {
            System.out.println("Error listing bookings: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/test/{bookingId}")
    public ResponseEntity<String> testBooking(@PathVariable String bookingId) {
        System.out.println("=== Test Booking ===");
        System.out.println("Testing booking ID: " + bookingId);
        
        try {
            Booking booking = bookingService.getBookingById(bookingId);
            
            if (booking == null) {
                System.out.println("Booking not found");
                return ResponseEntity.ok("Booking not found: " + bookingId);
            } else {
                System.out.println("Found booking: " + booking.getBookingId());
                return ResponseEntity.ok("Found booking: " + booking.getBookingId() + 
                                     ", Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null") +
                                     ", Status: " + booking.getParcelStatus());
            }
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/test-exists/{bookingId}")
    public ResponseEntity<String> testBookingExists(@PathVariable String bookingId) {
        System.out.println("=== Test Booking Exists ===");
        System.out.println("Testing if booking exists: " + bookingId);
        
        try {
            Booking booking = bookingService.getBookingById(bookingId);
            
            if (booking == null) {
                System.out.println("Booking not found");
                return ResponseEntity.ok("Booking not found for ID: " + bookingId);
            } else {
                System.out.println("Found booking: " + booking.getBookingId());
                System.out.println("Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null"));
                System.out.println("Status: " + booking.getParcelStatus());
                return ResponseEntity.ok("Found booking: " + booking.getBookingId() + 
                                     ", Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null") +
                                     ", Status: " + booking.getParcelStatus());
            }
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/test-booking/{bookingId}")
    public ResponseEntity<String> testBookingLookup(@PathVariable String bookingId) {
        System.out.println("=== Test Booking Lookup ===");
        System.out.println("Testing booking ID: " + bookingId);
        
        try {
            // Test the repository directly
            System.out.println("Calling bookingService.getBookingById...");
            Booking booking = bookingService.getBookingById(bookingId);
            
            if (booking == null) {
                System.out.println("Booking not found in service");
                return ResponseEntity.ok("Booking not found: " + bookingId);
            } else {
                System.out.println("Found booking: " + booking.getBookingId());
                System.out.println("Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null"));
                System.out.println("Status: " + booking.getParcelStatus());
                return ResponseEntity.ok("Found booking: " + booking.getBookingId() + 
                                     ", Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null") +
                                     ", Status: " + booking.getParcelStatus());
            }
        } catch (Exception e) {
            System.out.println("Error in testBookingLookup: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/debug/{bookingId}")
    public ResponseEntity<String> debugBooking(@PathVariable String bookingId) {
        System.out.println("=== Debug Booking ===");
        System.out.println("Testing booking ID: " + bookingId);
        
        try {
            Booking booking = bookingService.getBookingById(bookingId);
            
            if (booking == null) {
                System.out.println("Booking not found");
                return ResponseEntity.ok("Booking not found: " + bookingId);
            } else {
                System.out.println("Found booking: " + booking.getBookingId());
                return ResponseEntity.ok("Found booking: " + booking.getBookingId() + 
                                 ", Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null") +
                                 ", Status: " + booking.getParcelStatus());
            }
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/check-bookings")
    public ResponseEntity<String> checkBookings() {
        System.out.println("=== Check All Bookings ===");
        
        try {
            List<Booking> allBookings = bookingService.getAllBookings();
            System.out.println("Total bookings found: " + allBookings.size());
            
            StringBuilder result = new StringBuilder();
            result.append("Total bookings: ").append(allBookings.size()).append("\n");
            
            for (Booking booking : allBookings) {
                result.append("Booking ID: ").append(booking.getBookingId())
                      .append(", Customer: ").append(booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null")
                      .append(", Status: ").append(booking.getParcelStatus())
                      .append("\n");
            }
            
            return ResponseEntity.ok(result.toString());
        } catch (Exception e) {
            System.out.println("Error checking bookings: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
} 
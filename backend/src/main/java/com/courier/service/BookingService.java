package com.courier.service;

import com.courier.dto.BookingPage;
import com.courier.model.Booking;
import com.courier.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.ArrayList;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    public Booking createBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    public Booking getBookingById(String bookingId) {
        System.out.println("=== BookingService.getBookingById ===");
        System.out.println("Searching for booking ID: " + bookingId);
        
        try {
            // First, let's check if the booking exists in the repository
            System.out.println("Calling repository.findByBookingId...");
            Booking booking = bookingRepository.findByBookingId(bookingId).orElse(null);
            
            if (booking == null) {
                System.out.println("Booking not found in repository for ID: " + bookingId);
                
                // Let's also check what bookings exist in the database
                System.out.println("Checking all bookings in database...");
                List<Booking> allBookings = bookingRepository.findAll();
                System.out.println("Total bookings in database: " + allBookings.size());
                for (Booking b : allBookings) {
                    System.out.println("Booking ID: " + b.getBookingId() + ", Customer: " + 
                                    (b.getCustomer() != null ? b.getCustomer().getCustomerName() : "null"));
                }
            } else {
                System.out.println("Found booking: " + booking.getBookingId());
                System.out.println("Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null"));
                System.out.println("Status: " + booking.getParcelStatus());
            }
            
            return booking;
        } catch (Exception e) {
            System.out.println("Error in getBookingById: " + e.getMessage());
            e.printStackTrace();
            return null;
        }
    }

    public Booking updateBooking(Booking booking) {
        System.out.println("=== BookingService.updateBooking ===");
        System.out.println("Updating booking ID: " + booking.getBookingId());
        
        try {
            Booking updatedBooking = bookingRepository.save(booking);
            System.out.println("Booking updated successfully");
            return updatedBooking;
        } catch (Exception e) {
            System.out.println("Error updating booking: " + e.getMessage());
            e.printStackTrace();
            return null;
        }
    }

    public BookingPage getCustomerBookingsPaginated(Long customerId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Booking> bookingPage = bookingRepository.findByCustomerIdOrderByCreatedAtDesc(customerId, pageable);
        
        return new BookingPage(
            bookingPage.getContent(),
            bookingPage.getTotalElements(),
            bookingPage.getTotalPages(),
            bookingPage.getNumber(),
            bookingPage.getSize()
        );
    }

    public BookingPage getAllBookingsPaginated(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Booking> bookingPage = bookingRepository.findAllByOrderByCreatedAtDesc(pageable);
        
        return new BookingPage(
            bookingPage.getContent(),
            bookingPage.getTotalElements(),
            bookingPage.getTotalPages(),
            bookingPage.getNumber(),
            bookingPage.getSize()
        );
    }

    public List<Booking> getAllBookings() {
        System.out.println("=== BookingService.getAllBookings ===");
        
        try {
            List<Booking> allBookings = bookingRepository.findAll();
            System.out.println("Found " + allBookings.size() + " bookings in database");
            
            for (Booking booking : allBookings) {
                System.out.println("Booking ID: " + booking.getBookingId() + 
                                 ", Customer: " + (booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null") +
                                 ", Status: " + booking.getParcelStatus());
            }
            
            return allBookings;
        } catch (Exception e) {
            System.out.println("Error getting all bookings: " + e.getMessage());
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    public void exportCustomerBookings(Long customerId) {
        // Implementation for exporting customer bookings
    }

    public byte[] exportCustomerBookings(Long customerId, String format) {
        // Implementation for exporting customer bookings with format
        // This is a placeholder implementation
        return new byte[0];
    }

    public void generateExcelReport(List<Booking> bookings, String filename) {
        // Implementation for generating Excel report
    }

    public void generatePdfReport(List<Booking> bookings, String filename) {
        // Implementation for generating PDF report
    }
} 
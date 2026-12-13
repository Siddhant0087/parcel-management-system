package com.courier.service;

import com.courier.dto.AuthResponse;
import com.courier.dto.LoginRequest;
import com.courier.dto.RegisterRequest;
import com.courier.dto.PasswordChangeRequest;
import com.courier.dto.PasswordChangeResponse;
import com.courier.model.Customer;
import com.courier.model.UserRole;
import com.courier.repository.CustomerRepository;
import com.courier.util.JwtUtil;
import com.courier.util.PasswordUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;
import jakarta.persistence.PrePersist;
import java.time.LocalDateTime;

@Service
public class AuthService {
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private PasswordUtil passwordUtil;
    
    public AuthResponse register(RegisterRequest request) {
        try {
            System.out.println("=== Registration Debug ===");
            System.out.println("Registering user: " + request.getEmail());
            System.out.println("Role: " + request.getRole());
            
            // Check if email already exists
            if (customerRepository.findByEmail(request.getEmail()).isPresent()) {
                System.out.println("Email already exists");
                return new AuthResponse(false, "Email already registered", null, null, null, null, null, null, null, null, null);
            }
            
            // Create new customer
            Customer customer = new Customer();
            
            // Set customer properties
            customer.setCustomerName(request.getCustomerName());
            customer.setEmail(request.getEmail());
            customer.setCountryCode(request.getCountryCode());
            customer.setMobileNumber(request.getMobileNumber());
            customer.setAddress(request.getAddress());
            String hashedPassword = passwordUtil.encode(request.getPassword());
            customer.setPassword(hashedPassword);
            customer.setRole(UserRole.valueOf(request.getRole()));
            customer.setGetUpdatesVia(request.getGetUpdatesVia());
            
            // Generate unique ID
            String prefix = UserRole.valueOf(request.getRole()) == UserRole.CUSTOMER ? "CUST" : "OFF";
            String timestamp = String.valueOf(System.currentTimeMillis()).substring(8);
            String randomSuffix = String.valueOf((int)(Math.random() * 1000));
            String uniqueId = prefix + timestamp + randomSuffix;
            customer.setUniqueId(uniqueId);
            System.out.println("Generated unique ID: " + uniqueId);
            
            // Save customer
            Customer savedCustomer = customerRepository.save(customer);
            
            // Generate JWT token
            String token = jwtUtil.generateToken(savedCustomer.getEmail(), savedCustomer.getId(), savedCustomer.getRole());
            
            System.out.println("Registration successful for: " + savedCustomer.getCustomerName());
            
            return new AuthResponse(
                true, 
                "Registration successful for: " + savedCustomer.getCustomerName(), 
                token, 
                savedCustomer.getId(), 
                savedCustomer.getCustomerName(), 
                savedCustomer.getEmail(), 
                savedCustomer.getCountryCode(), 
                savedCustomer.getMobileNumber(), 
                savedCustomer.getAddress(), 
                savedCustomer.getRole().toString(),
                savedCustomer.getUniqueId(),
                savedCustomer.getGetUpdatesVia()
            );
            
        } catch (Exception e) {
            System.err.println("Registration error: " + e.getMessage());
            e.printStackTrace();
            return new AuthResponse(false, "Registration failed: " + e.getMessage(), null, null, null, null, null, null, null, null, null);
        }
    }
    
    public AuthResponse login(LoginRequest request) {
        System.out.println("=== Customer Login Debug ===");
        System.out.println("Login attempt with email/uniqueId: " + request.getEmail());
        System.out.println("Password provided: " + (request.getPassword() != null ? "YES" : "NO"));
        
        Optional<Customer> customerOpt = null;
        
        // Try to find customer by unique ID first
        customerOpt = customerRepository.findByUniqueId(request.getEmail());
        System.out.println("Search by unique ID result: " + (customerOpt.isPresent() ? "FOUND" : "NOT FOUND"));
        
        if (customerOpt.isEmpty()) {
            // Fallback to email login for backward compatibility
            System.out.println("Trying email fallback...");
            customerOpt = customerRepository.findByEmail(request.getEmail());
            System.out.println("Search by email result: " + (customerOpt.isPresent() ? "FOUND" : "NOT FOUND"));
        }
        
        if (customerOpt.isEmpty()) {
            System.out.println("No customer found with unique ID or email");
            return new AuthResponse(false, "Invalid unique ID/email or password", null, null, null, null, null, null, null, null, null);
        }
        
        Customer customer = customerOpt.get();
        System.out.println("Found customer: " + customer.getCustomerName());
        System.out.println("Customer email: " + customer.getEmail());
        System.out.println("Customer unique ID: " + customer.getUniqueId());
        System.out.println("Customer role: " + customer.getRole());
        
        // Check if user is a customer (not an officer)
        if (customer.getRole() != UserRole.CUSTOMER) {
            System.out.println("Access denied - user is not a customer");
            return new AuthResponse(
                false, 
                "Access denied. Customer login required. Please use officer login for officer accounts.", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        // Check password
        boolean passwordMatches = passwordUtil.matches(request.getPassword(), customer.getPassword());
        System.out.println("Password verification: " + (passwordMatches ? "SUCCESS" : "FAILED"));
        
        if (!passwordMatches) {
            System.out.println("Password verification failed");
            return new AuthResponse(false, "Invalid unique ID/email or password", null, null, null, null, null, null, null, null, null);
        }
        
        // Generate token
        String token = jwtUtil.generateToken(customer.getEmail(), customer.getId(), customer.getRole());
        System.out.println("Generated token successfully");
        System.out.println("Token contains role: " + customer.getRole().name());
        
        return new AuthResponse(
            true, 
            "Login successful", 
            token, 
            customer.getId(), 
            customer.getCustomerName(), 
            customer.getEmail(), 
            customer.getCountryCode(), 
            customer.getMobileNumber(), 
            customer.getAddress(), 
            customer.getRole().toString(),
            customer.getUniqueId(),
            customer.getGetUpdatesVia()
        );
    }
    
    public AuthResponse officerLogin(LoginRequest request) {
        System.out.println("=== Officer Login Debug ===");
        System.out.println("Login attempt with email/uniqueId: " + request.getEmail());
        System.out.println("Password provided: " + (request.getPassword() != null ? "YES" : "NO"));
        
        Optional<Customer> customerOpt = null;
        
        // Try to find customer by unique ID first
        customerOpt = customerRepository.findByUniqueId(request.getEmail());
        System.out.println("Search by unique ID result: " + (customerOpt.isPresent() ? "FOUND" : "NOT FOUND"));
        
        if (customerOpt.isEmpty()) {
            // Fallback to email login for backward compatibility
            System.out.println("Trying email fallback...");
            customerOpt = customerRepository.findByEmail(request.getEmail());
            System.out.println("Search by email result: " + (customerOpt.isPresent() ? "FOUND" : "NOT FOUND"));
        }
        
        if (customerOpt.isEmpty()) {
            System.out.println("No customer found with unique ID or email");
            return new AuthResponse(
                false, 
                "Invalid unique ID/email or password", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        Customer customer = customerOpt.get();
        System.out.println("Found customer: " + customer.getCustomerName());
        System.out.println("Customer email: " + customer.getEmail());
        System.out.println("Customer unique ID: " + customer.getUniqueId());
        System.out.println("Customer role: " + customer.getRole());
        
        // Check if user is an officer
        if (customer.getRole() != UserRole.OFFICER) {
            System.out.println("Access denied - user is not an officer");
            return new AuthResponse(
                false, 
                "Access denied. Officer privileges required", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        // Check password
        boolean passwordMatches = passwordUtil.matches(request.getPassword(), customer.getPassword());
        System.out.println("Password verification: " + (passwordMatches ? "SUCCESS" : "FAILED"));
        
        if (!passwordMatches) {
            System.out.println("Password verification failed");
            return new AuthResponse(
                false, 
                "Invalid unique ID/email or password", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        // Generate token
        String token = jwtUtil.generateToken(customer.getEmail(), customer.getId(), customer.getRole().name());
        System.out.println("Generated token successfully");
        System.out.println("Token contains role: " + customer.getRole().name());
        
        return new AuthResponse(
            true, 
            "Officer login successful", 
            token, 
            customer.getId(), 
            customer.getCustomerName(), 
            customer.getEmail(), 
            customer.getCountryCode(), 
            customer.getMobileNumber(), 
            customer.getAddress(), 
            customer.getRole().toString(),
            customer.getUniqueId(),
            customer.getGetUpdatesVia()
        );
    }
    
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id).orElse(null);
    }
    
    public Customer getCustomerByEmail(String email) {
        return customerRepository.findByEmail(email).orElse(null);
    }
    
    public Customer getCustomerByUniqueId(String uniqueId) {
        return customerRepository.findByUniqueId(uniqueId).orElse(null);
    }

    public Customer saveCustomer(Customer customer) {
        try {
            // Generate unique ID if not already set
            if (customer.getUniqueId() == null || customer.getUniqueId().trim().isEmpty()) {
                String prefix = customer.getRole() == UserRole.CUSTOMER ? "CUST" : "OFF";
                String timestamp = String.valueOf(System.currentTimeMillis());
                String randomSuffix = String.valueOf((int)(Math.random() * 1000));
                String uniqueId = prefix + timestamp.substring(timestamp.length() - 6) + randomSuffix;
                customer.setUniqueId(uniqueId);
            }
            
            // Set timestamps
            if (customer.getCreatedAt() == null) {
                customer.setCreatedAt(LocalDateTime.now());
            }
            customer.setUpdatedAt(LocalDateTime.now());
            
            // Save and return the customer
            return customerRepository.save(customer);
        } catch (Exception e) {
            System.err.println("Error saving customer: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to save customer: " + e.getMessage());
        }
    }

    public PasswordChangeResponse changePassword(Long userId, PasswordChangeRequest request) {
        try {
            System.out.println("=== Password Change Service Debug ===");
            System.out.println("Changing password for user ID: " + userId);
            System.out.println("Current password provided: " + (request.getCurrentPassword() != null ? "YES" : "NO"));
            System.out.println("New password provided: " + (request.getNewPassword() != null ? "YES" : "NO"));
            System.out.println("Confirm password provided: " + (request.getConfirmPassword() != null ? "YES" : "NO"));
            
            // Get the customer
            Customer customer = customerRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("Customer not found"));
            
            System.out.println("Found customer: " + customer.getCustomerName());
            System.out.println("Customer email: " + customer.getEmail());
            System.out.println("Customer current password hash: " + customer.getPassword().substring(0, Math.min(customer.getPassword().length(), 20)) + "...");
            
            // Verify current password
            boolean passwordMatches = passwordUtil.matches(request.getCurrentPassword(), customer.getPassword());
            System.out.println("Current password verification: " + (passwordMatches ? "SUCCESS" : "FAILED"));
            
            if (!passwordMatches) {
                System.out.println("Current password verification failed");
                return new PasswordChangeResponse(false, "Current password is incorrect");
            }
            
            // Check if new password matches confirm password
            if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                System.out.println("Password confirmation mismatch");
                return new PasswordChangeResponse(false, "New password and confirm password do not match");
            }
            
            // Hash the new password
            String hashedPassword = passwordUtil.encode(request.getNewPassword());
            System.out.println("New password hashed successfully");
            System.out.println("New password hash: " + hashedPassword.substring(0, Math.min(hashedPassword.length(), 20)) + "...");
            
            // Update the password
            customer.setPassword(hashedPassword);
            customerRepository.save(customer);
            
            System.out.println("Password updated successfully in database");
            return new PasswordChangeResponse(true, "Password updated successfully");
            
        } catch (Exception e) {
            System.err.println("Error changing password: " + e.getMessage());
            e.printStackTrace();
            return new PasswordChangeResponse(false, "Failed to update password: " + e.getMessage());
        }
    }
} 
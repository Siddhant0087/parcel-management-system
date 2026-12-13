package com.courier.dto;

import com.courier.model.DeliveryType;
import com.courier.model.PackingPreference;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

public class BookingRequest {
    
    // Customer information (for officer bookings)
    private String customerName;
    
    private String customerEmail;
    
    private String customerMobile;
    
    @NotBlank(message = "Receiver name is required")
    private String receiverName;
    
    @NotBlank(message = "Receiver address is required")
    private String receiverAddress;
    
    @NotBlank(message = "Receiver PIN is required")
    @Pattern(regexp = "^[0-9]{6}$", message = "PIN must be 6 digits")
    private String receiverPin;
    
    @NotBlank(message = "Receiver mobile is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile number must be 10 digits")
    private String receiverMobile;
    
    @NotBlank(message = "Pickup name is required")
    private String pickupName;
    
    @NotBlank(message = "Pickup address is required")
    private String pickupAddress;
    
    @NotNull(message = "Parcel weight is required")
    @Min(value = 1, message = "Weight must be at least 1 gram")
    private Integer parcelWeightInGram;
    
    @NotBlank(message = "Parcel contents description is required")
    private String parcelContentsDescription;
    
    @NotNull(message = "Delivery type is required")
    private DeliveryType parcelDeliveryType;
    
    @NotNull(message = "Packing preference is required")
    private PackingPreference parcelPackingPreference;
    
    private LocalDateTime parcelPickupTime;
    
    private LocalDateTime parcelDropoffTime;
    
    // Getters and Setters for customer information
    public String getCustomerName() {
        return customerName;
    }
    
    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
    
    public String getCustomerEmail() {
        return customerEmail;
    }
    
    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
    }
    
    public String getCustomerMobile() {
        return customerMobile;
    }
    
    public void setCustomerMobile(String customerMobile) {
        this.customerMobile = customerMobile;
    }
    
    // Getters and Setters for existing fields
    public String getReceiverName() {
        return receiverName;
    }
    
    public void setReceiverName(String receiverName) {
        this.receiverName = receiverName;
    }
    
    public String getReceiverAddress() {
        return receiverAddress;
    }
    
    public void setReceiverAddress(String receiverAddress) {
        this.receiverAddress = receiverAddress;
    }
    
    public String getReceiverPin() {
        return receiverPin;
    }
    
    public void setReceiverPin(String receiverPin) {
        this.receiverPin = receiverPin;
    }
    
    public String getReceiverMobile() {
        return receiverMobile;
    }
    
    public void setReceiverMobile(String receiverMobile) {
        this.receiverMobile = receiverMobile;
    }
    
    public String getPickupName() {
        return pickupName;
    }
    
    public void setPickupName(String pickupName) {
        this.pickupName = pickupName;
    }
    
    public String getPickupAddress() {
        return pickupAddress;
    }
    
    public void setPickupAddress(String pickupAddress) {
        this.pickupAddress = pickupAddress;
    }
    
    public Integer getParcelWeightInGram() {
        return parcelWeightInGram;
    }
    
    public void setParcelWeightInGram(Integer parcelWeightInGram) {
        this.parcelWeightInGram = parcelWeightInGram;
    }
    
    public String getParcelContentsDescription() {
        return parcelContentsDescription;
    }
    
    public void setParcelContentsDescription(String parcelContentsDescription) {
        this.parcelContentsDescription = parcelContentsDescription;
    }
    
    public DeliveryType getParcelDeliveryType() {
        return parcelDeliveryType;
    }
    
    public void setParcelDeliveryType(DeliveryType parcelDeliveryType) {
        this.parcelDeliveryType = parcelDeliveryType;
    }
    
    public PackingPreference getParcelPackingPreference() {
        return parcelPackingPreference;
    }
    
    public void setParcelPackingPreference(PackingPreference parcelPackingPreference) {
        this.parcelPackingPreference = parcelPackingPreference;
    }
    
    public LocalDateTime getParcelPickupTime() {
        return parcelPickupTime;
    }
    
    public void setParcelPickupTime(LocalDateTime parcelPickupTime) {
        this.parcelPickupTime = parcelPickupTime;
    }
    
    public LocalDateTime getParcelDropoffTime() {
        return parcelDropoffTime;
    }
    
    public void setParcelDropoffTime(LocalDateTime parcelDropoffTime) {
        this.parcelDropoffTime = parcelDropoffTime;
    }
} 
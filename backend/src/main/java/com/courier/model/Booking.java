package com.courier.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "booking_id", unique = true, nullable = false)
    private String bookingId;
    
    @ManyToOne
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;
    
    @NotBlank(message = "Receiver name is required")
    @Column(name = "receiver_name", nullable = false)
    private String receiverName;
    
    @NotBlank(message = "Receiver address is required")
    @Column(name = "receiver_address", nullable = false)
    private String receiverAddress;
    
    @NotBlank(message = "Receiver PIN is required")
    @Pattern(regexp = "^[0-9]{6}$", message = "PIN must be 6 digits")
    @Column(name = "receiver_pin", nullable = false)
    private String receiverPin;
    
    @NotBlank(message = "Receiver mobile is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile number must be 10 digits")
    @Column(name = "receiver_mobile", nullable = false)
    private String receiverMobile;
    
    @NotBlank(message = "Pickup name is required")
    @Column(name = "pickup_name", nullable = false)
    private String pickupName;
    
    @NotBlank(message = "Pickup address is required")
    @Column(name = "pickup_address", nullable = false)
    private String pickupAddress;
    
    @NotNull(message = "Parcel weight is required")
    @Min(value = 1, message = "Weight must be at least 1 gram")
    @Column(name = "parcel_weight_gram", nullable = false)
    private Integer parcelWeightInGram;
    
    @NotBlank(message = "Parcel contents description is required")
    @Column(name = "parcel_contents_description", nullable = false)
    private String parcelContentsDescription;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "parcel_delivery_type", nullable = false)
    private DeliveryType parcelDeliveryType;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "parcel_packing_preference", nullable = false)
    private PackingPreference parcelPackingPreference;
    
    @Column(name = "parcel_pickup_time")
    private LocalDateTime parcelPickupTime;
    
    @Column(name = "parcel_dropoff_time")
    private LocalDateTime parcelDropoffTime;
    
    @NotNull(message = "Service cost is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Service cost must be greater than 0")
    @Column(name = "parcel_service_cost", nullable = false, precision = 10, scale = 2)
    private BigDecimal parcelServiceCost;
    
    @Column(name = "parcel_payment_time")
    private LocalDateTime parcelPaymentTime;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "parcel_status", nullable = false)
    private ParcelStatus parcelStatus = ParcelStatus.NEW;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Constructors
    public Booking() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.bookingId = generateBookingId();
    }
    
    // Generate unique booking ID
    private String generateBookingId() {
        return "BK" + System.currentTimeMillis();
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getBookingId() {
        return bookingId;
    }
    
    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }
    
    public Customer getCustomer() {
        return customer;
    }
    
    public void setCustomer(Customer customer) {
        this.customer = customer;
    }
    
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
    
    public BigDecimal getParcelServiceCost() {
        return parcelServiceCost;
    }
    
    public void setParcelServiceCost(BigDecimal parcelServiceCost) {
        this.parcelServiceCost = parcelServiceCost;
    }
    
    public LocalDateTime getParcelPaymentTime() {
        return parcelPaymentTime;
    }
    
    public void setParcelPaymentTime(LocalDateTime parcelPaymentTime) {
        this.parcelPaymentTime = parcelPaymentTime;
    }
    
    public ParcelStatus getParcelStatus() {
        return parcelStatus;
    }
    
    public void setParcelStatus(ParcelStatus parcelStatus) {
        this.parcelStatus = parcelStatus;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
} 
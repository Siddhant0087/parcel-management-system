package com.courier.model;

public enum ParcelStatus {
    NEW("New"),
    SCHEDULED("Scheduled"),
    PICKED_UP("Picked Up"),
    ASSIGNED("Assigned"),
    BOOKED("Booked"),
    IN_TRANSIT("In Transit"),
    DELIVERED("Delivered"),
    CANCELLED("Cancelled");
    
    private final String displayName;
    
    ParcelStatus(String displayName) {
        this.displayName = displayName;
    }
    
    public String getDisplayName() {
        return displayName;
    }
} 
export interface Customer {
  id: number;
  customerName: string;
  email: string;
  mobileNumber: string;
  countryCode: string;
  address: string;
  role: string;
}

export interface Booking {
  id?: number;
  bookingId: string;
  customerId?: number;
  customer?: Customer; // Add customer relationship
  receiverName: string;
  receiverAddress: string;
  receiverPin: string;
  receiverMobile: string;
  pickupName: string;
  pickupAddress: string;
  parcelWeightInGram: number;
  parcelContentsDescription: string;
  parcelDeliveryType: string;
  parcelPackingPreference: string;
  parcelPickupTime: string;
  parcelDropoffTime: string;
  parcelServiceCost: number;
  parcelStatus: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingRequest {
  receiverName: string;
  receiverAddress: string;
  receiverPin: string;
  receiverMobile: string;
  pickupName: string;
  pickupAddress: string;
  parcelWeightInGram: number;
  parcelContentsDescription: string;
  parcelDeliveryType: string;
  parcelPackingPreference: string;
  parcelPickupTime: string;
  parcelDropoffTime: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  booking?: Booking;
}

export interface BookingPage {
  content: Booking[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export enum DeliveryType {
  STANDARD = 'STANDARD',
  EXPRESS = 'EXPRESS',
  SAME_DAY = 'SAME_DAY'
}

export enum PackingPreference {
  BASIC = 'BASIC',
  PREMIUM = 'PREMIUM'
}

export enum ParcelStatus {
  NEW = 'NEW',
  SCHEDULED = 'SCHEDULED',
  PICKED_UP = 'PICKED_UP',
  ASSIGNED = 'ASSIGNED',
  BOOKED = 'BOOKED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
} 
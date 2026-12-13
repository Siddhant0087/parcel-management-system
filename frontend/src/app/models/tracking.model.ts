export interface TrackingResponse {
  success: boolean;
  message: string;
  booking?: Booking;
}

export interface Booking {
  bookingId: string;
  receiverName: string;
  receiverAddress: string;
  createdAt: string;
  parcelStatus: string;
  customer?: Customer;
}

export interface Customer {
  id: number;
  customerName: string;
  email: string;
  address: string;
} 
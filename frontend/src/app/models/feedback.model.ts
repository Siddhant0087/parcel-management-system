export interface FeedbackRequest {
  bookingId: string;
  description: string;
  rating: number;
}

export interface FeedbackResponse {
  success: boolean;
  message: string;
  feedback?: Feedback;
}

export interface Feedback {
  id?: number;
  customer?: Customer;
  booking?: Booking;
  feedbackDescription: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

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
  customer?: Customer;
  receiverName: string;
  receiverAddress: string;
  receiverPin: string;
  receiverMobile: string;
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
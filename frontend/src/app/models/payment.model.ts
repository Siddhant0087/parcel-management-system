export interface PaymentRequest {
  bookingId: string;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
}

export interface PaymentResponse {
  success: boolean;
  message: string;
  payment?: Payment;
}

export interface Payment {
  paymentId: string;
  transactionId: string;
  transactionAmount: number;
  transactionDate: string;
  transactionType: string;
  transactionStatus: string;
  cardNumber: string;
  cardholderName: string;
}

export interface InvoiceResponse {
  success: boolean;
  message: string;
  invoiceData?: InvoiceData;
}

export interface InvoiceData {
  bookingId: string;
  paymentId: string;
  transactionId: string;
  invoiceNumber: string;
  receiverName: string;
  receiverAddress: string;
  receiverPin: string;
  receiverMobile: string;
  parcelWeight: number;
  parcelContents: string;
  deliveryType: string;
  packingPreference: string;
  pickupTime: string;
  dropoffTime: string;
  serviceCost: number;
  paymentTime: string;
} 
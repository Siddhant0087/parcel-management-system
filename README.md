# Courier Service Management System

A comprehensive web application built with Angular 19.2.0 (Frontend) and Spring Boot with Java 17 (Backend) for managing courier services, bookings, tracking, and payments.

## Features

### Customer Features
- **Registration & Login**: Secure customer registration with email validation and password encryption
- **Booking Service**: Create parcel bookings with automatic cost calculation
- **Tracking**: Track parcel status using booking ID
- **Previous Bookings**: View booking history with filtering and pagination
- **Payment**: Secure online payment with card validation
- **Invoice Generation**: Download invoices for completed bookings
- **Booking Cancellation**: Cancel bookings with status management
- **Feedback**: Provide feedback for delivered parcels

### Officer Features
- **Officer Login**: Secure officer authentication
- **Booking Management**: Create bookings on behalf of customers
- **Tracking**: Track all parcels in the system
- **Delivery Status Updates**: Update parcel delivery status
- **Pickup Scheduling**: Schedule pickup and drop-off times
- **View All Bookings**: Comprehensive booking management with filters
- **Feedback Management**: View customer feedback for delivered parcels

## Technology Stack

### Frontend
- **Angular**: 19.2.0
- **TypeScript**: Latest
- **Angular Material**: For UI components
- **RxJS**: For reactive programming
- **Angular Router**: For navigation

### Backend
- **Spring Boot**: Latest version
- **Java**: 17
- **Spring Security**: For authentication and authorization
- **Spring Data JPA**: For database operations
- **H2 Database**: For development (can be changed to MySQL/PostgreSQL)
- **BCrypt**: For password encryption
- **JWT**: For token-based authentication

## Project Structure

```
case-study/
├── frontend/                 # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   ├── guards/
│   │   │   └── shared/
│   │   ├── assets/
│   │   └── styles/
├── backend/                  # Spring Boot application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/
│   │   │   │       └── courier/
│   │   │   │           ├── controller/
│   │   │   │           ├── service/
│   │   │   │           ├── repository/
│   │   │   │           ├── model/
│   │   │   │           ├── dto/
│   │   │   │           ├── config/
│   │   │   │           └── util/
│   │   │   └── resources/
│   │   └── test/
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Java 17
- Angular CLI
- Maven

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd case-study
   ```

2. **Backend Setup**
   ```bash
   cd backend
   mvn clean install
   mvn spring-boot:run
   ```
   The backend will run on `http://localhost:8080`

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ng serve
   ```
   The frontend will run on `http://localhost:4200`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Customer registration
- `POST /api/auth/login` - User login
- `POST /api/auth/officer-login` - Officer login

### Customer Management
- `GET /api/customers/{id}` - Get customer details
- `PUT /api/customers/{id}` - Update customer details

### Booking Management
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/customer/{customerId}` - Get customer bookings
- `GET /api/bookings/all` - Get all bookings (Officer)
- `PUT /api/bookings/{id}/status` - Update booking status
- `DELETE /api/bookings/{id}` - Cancel booking

### Tracking
- `GET /api/bookings/track/{bookingId}` - Track parcel

### Payment
- `POST /api/payments` - Process payment
- `GET /api/payments/{bookingId}` - Get payment details

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all feedback (Officer)

## Security Features

- **Password Encryption**: BCrypt encryption for all passwords
- **JWT Authentication**: Token-based authentication
- **Role-based Access**: Customer and Officer role management
- **Input Validation**: Comprehensive frontend and backend validation
- **CORS Configuration**: Proper CORS setup for frontend-backend communication

## UI/UX Features

- **Responsive Design**: Mobile-friendly interface
- **Material Design**: Modern and consistent UI components
- **Colorful Theme**: User-friendly, minimal, and colorful design
- **Loading States**: Proper loading indicators
- **Error Handling**: User-friendly error messages
- **Success Messages**: Clear success confirmations

## Database Schema

The application uses the following main entities:
- **Customer**: User information and preferences
- **Officer**: Officer account management
- **Booking**: Parcel booking details
- **Payment**: Payment transaction details
- **Feedback**: Customer feedback system
- **Tracking**: Parcel status tracking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License. 
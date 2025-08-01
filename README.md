# 🩺 Doctor Appointment Booking System

A comprehensive NestJS backend system for managing doctor appointments with RESTful APIs, built following clean architecture principles.

## 🚀 Features

- **Doctor Management**: CRUD operations for doctors with specializations, working hours, and availability
- **Appointment Booking**: Secure appointment booking with double-booking prevention
- **Time Slot Management**: Dynamic time slot generation based on doctor availability
- **Data Validation**: Comprehensive input validation using DTOs and class-validator
- **API Documentation**: Auto-generated Swagger/OpenAPI documentation
- **Database Integration**: PostgreSQL with TypeORM for robust data persistence
- **Error Handling**: Proper HTTP status codes and error messages
- **Filtering & Pagination**: Advanced querying capabilities

## 🏗️ Architecture

```
src/
├── controllers/          # REST API endpoints
├── services/            # Business logic layer
├── entities/            # Database models
├── dto/                 # Data Transfer Objects
├── database/            # Seeds and migrations
└── main.ts             # Application bootstrap
```

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd doctor-appointment-booking
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   DB_NAME=doctor_appointment_booking

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=24h

   # Application Configuration
   APP_PORT=3000
   ```

4. **Database Setup**
   - Create a PostgreSQL database named `doctor_appointment_booking`
   - The application will automatically create tables on startup

5. **Seed the Database** (Optional)
   ```bash
   npm run seed
   ```

## 🚀 Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod

# Watch mode
npm run start
```

The application will be available at:
- **API**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api-docs

## 📚 API Endpoints

### Doctors
- `GET /api/v1/doctors` - Get all doctors (with pagination and filtering)
- `GET /api/v1/doctors/:id` - Get doctor by ID
- `POST /api/v1/doctors` - Create new doctor
- `PATCH /api/v1/doctors/:id` - Update doctor
- `DELETE /api/v1/doctors/:id` - Soft delete doctor
- `GET /api/v1/doctors/specializations` - Get all specializations

### Appointments
- `POST /api/v1/appointments` - Book new appointment
- `GET /api/v1/appointments/available-slots/:doctorId?date=YYYY-MM-DD` - Get available time slots

## 🧪 Testing the API

### Sample API Calls

1. **Get all doctors**
   ```bash
   curl -X GET "http://localhost:3000/api/v1/doctors"
   ```

2. **Filter doctors by specialization**
   ```bash
   curl -X GET "http://localhost:3000/api/v1/doctors?specialization=Cardiology"
   ```

3. **Get available time slots**
   ```bash
   curl -X GET "http://localhost:3000/api/v1/appointments/available-slots/{doctorId}?date=2024-01-15"
   ```

4. **Book an appointment**
   ```bash
   curl -X POST "http://localhost:3000/api/v1/appointments" \
        -H "Content-Type: application/json" \
        -d '{
          "patientName": "Jane Smith",
          "patientEmail": "jane.smith@email.com",
          "appointmentDate": "2024-01-15T10:00:00.000Z",
          "doctorId": "doctor-uuid-here"
        }'
   ```

## 🔒 Business Rules Implemented

- **No Double Booking**: System prevents booking the same time slot twice for the same doctor
- **Working Hours Validation**: Appointments can only be booked during doctor's working hours
- **Slot Duration**: Configurable appointment duration per doctor
- **Data Integrity**: Comprehensive validation on all inputs

## 🗃️ Database Schema

### Doctors Table
- `id` (UUID) - Primary key
- `firstName`, `lastName` - Doctor's name
- `email` (unique) - Contact email
- `specialization` - Medical specialization
- `bio` - Professional biography
- `consultationFee` - Consultation cost
- `workingHours` (JSON) - Weekly schedule
- `slotDurationMinutes` - Appointment duration
- `isActive` - Soft delete flag

### Appointments Table
- `id` (UUID) - Primary key
- `patientName` - Patient's name
- `patientEmail` - Patient's email
- `appointmentDate` - Scheduled date/time
- `doctorId` - Foreign key to doctors

## 🛡️ Error Handling

The API returns appropriate HTTP status codes:
- `200 OK` - Successful GET/PATCH requests
- `201 Created` - Successful POST requests
- `400 Bad Request` - Validation errors or business rule violations
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server errors

## 📝 Development Notes

### Key Design Decisions

1. **Modular Architecture**: Clean separation of controllers, services, and entities
2. **UUID Primary Keys**: For better security and scalability
3. **Soft Deletes**: Doctors are marked inactive rather than permanently deleted
4. **JSON Working Hours**: Flexible storage for complex scheduling
5. **Comprehensive Validation**: DTOs with decorators for input validation

### Trade-offs Made

- **Simplified Authentication**: No user authentication for time constraints
- **Basic Time Zone Handling**: Assumes single timezone operation
- **In-Memory Slot Calculation**: Real-time calculation vs. pre-stored slots

## 🧰 Technologies Used

- **NestJS** - Node.js framework
- **TypeScript** - Type-safe JavaScript
- **PostgreSQL** - Relational database
- **TypeORM** - Object-Relational Mapping
- **Swagger** - API documentation
- **Class Validator** - Input validation
- **Class Transformer** - Data transformation

## 📈 Future Enhancements

- JWT Authentication & Authorization
- Email notifications for appointments
- Calendar integration
- Real-time availability updates
- Multi-timezone support
- Appointment history and management
- Doctor ratings and reviews

## 🤝 Contributing

This project was built as a demonstration of NestJS backend development skills, following clean architecture principles and RESTful API design patterns.

---

**Built with ❤️ using NestJS**

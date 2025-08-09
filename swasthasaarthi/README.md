# SwasthaSaarthi - Aadhaar-Based Patient & Medicine Tracking System

## 🏥 Project Overview

SwasthaSaarthi is a decentralized, Aadhaar-integrated health tracking system designed to optimize supply chains for medical resources by ensuring authentic patient identity and tracking medicine flow in real-time. The primary objective is to combat fraud and corruption in rural government hospitals by preventing issues like fake patient entries and lack of real-time medicine stock tracking.

## 🛠️ Technology Stack

- **Patient Mobile App**: React Native
- **Doctor Panel (Web App)**: React.js
- **Admin Dashboard**: React.js with Firebase (Firestore) and Node.js
- **Authentication**: Mobile OTP via Firebase Auth
- **Database**: Firebase Firestore
- **Hosting**: Firebase Hosting
- **Blockchain Layer (Optional)**: Ethereum / Polygon for storing prescription hashes
- **Analytics**: Firebase with Chart.js, Recharts, or D3.js for trend visualization

## 👥 User Roles

### Patient
- Register using Aadhaar + Mobile OTP (Mock implementation for demo)
- Book appointments
- View prescription and medicine history

### Doctor
- Secure login via dedicated panel
- Add diagnosis for patients
- Prescribe medicines digitally
- Prescription details recorded with blockchain hash storage

### Admin
- Monitor Primary Healthcare Center (PHC) performance
- Access live analytics dashboard
- Track medicine usage and disease trends
- Track patient visits and detect fraud
- Export reports

## 🎨 UI/UX Design

Clean, modern, and intuitive interface with consistent color palette:
- **Primary Colors**: Light blues, greens, and grays
- **Responsive Design**: Seamless experience on mobile and web platforms

## 📁 Project Structure

```
swasthasaarthi/
├── patient-mobile-app/     # React Native mobile application
├── doctor-web-panel/       # React.js doctor interface
├── admin-dashboard/        # React.js admin dashboard
├── backend/               # Node.js backend services
├── shared/               # Shared utilities and types
└── README.md            # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- React Native CLI
- Firebase CLI
- Git

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd swasthasaarthi
```

2. Install dependencies for each component
```bash
# Patient Mobile App
cd patient-mobile-app
npm install

# Doctor Web Panel
cd ../doctor-web-panel
npm install

# Admin Dashboard
cd ../admin-dashboard
npm install

# Backend
cd ../backend
npm install
```

3. Set up Firebase configuration
- Create a Firebase project
- Enable Firestore and Authentication
- Add configuration files to each component

4. Start development servers
```bash
# Start all services (from project root)
npm run dev
```

## 🔧 Development

Each component has its own development environment:
- **Patient App**: `cd patient-mobile-app && npm start`
- **Doctor Panel**: `cd doctor-web-panel && npm start`
- **Admin Dashboard**: `cd admin-dashboard && npm start`
- **Backend**: `cd backend && npm run dev`

## 🔐 Security Features

- Encrypted data storage
- Role-based access control
- Aadhaar-based authentication
- Blockchain prescription verification
- Secure API endpoints

## 📊 Key Features

- **Real-time Medicine Tracking**
- **Fraud Detection**
- **Analytics Dashboard**
- **Prescription Management**
- **Appointment Booking**
- **Report Generation**

## 🤝 Contributing

Please read the contributing guidelines before making any changes.

## 📄 License

This project is licensed under the MIT License.
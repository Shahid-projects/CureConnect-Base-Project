# CureConnect - Integrated OPD & Hyperlocal Pharmacy Network

## 🏥 Project Overview

CureConnect is a comprehensive digital healthcare ecosystem designed to eliminate clinic waiting times, digitize prescriptions, and streamline medicine procurement. It features:

- **Smart OPD Queue Manager** - Real-time patient queue tracking
- **E-Prescription System** - Digital prescriptions with 15-minute edit window
- **Hyperlocal Medicine Discovery** - Find medicines within 5km radius
- **2-Hour QR Reserve System** - Temporary medicine reservations with automatic TTL

## 🛠️ Technology Stack

### Frontend (This Project)
- **Framework**: React.js 18+ (with TypeScript)
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Icons**: Lucide React & React Icons
- **Notifications**: React Toastify

### Backend (To Be Built)
- Node.js, Express.js
- MongoDB Atlas
- JWT Authentication
- Node-Cron for TTL management

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx           # Main navigation bar
│   └── Footer.tsx           # Footer component
├── pages/
│   ├── LandingPage.tsx       # Home page
│   ├── LoginPage.tsx         # Authentication
│   ├── RegisterPage.tsx      # User registration
│   ├── Patient/
│   │   ├── PatientDashboard.tsx
│   │   ├── SearchDoctors.tsx
│   │   ├── DoctorDetails.tsx
│   │   ├── BookAppointment.tsx
│   │   ├── MyPrescriptions.tsx
│   │   ├── SearchMedicines.tsx
│   │   ├── PharmacyList.tsx
│   │   ├── ReservationCart.tsx
│   │   └── MyReservations.tsx
│   ├── Doctor/
│   │   ├── DoctorDashboard.tsx
│   │   ├── QueueManager.tsx
│   │   ├── CreatePrescription.tsx
│   │   └── PatientHistory.tsx
│   ├── Pharmacist/
│   │   ├── PharmacistDashboard.tsx
│   │   ├── InventoryManagement.tsx
│   │   ├── BulkUpload.tsx
│   │   └── PendingReservations.tsx
│   └── Admin/
│       ├── AdminDashboard.tsx
│       ├── UserVerification.tsx
│       └── MedicineDatabase.tsx
├── App.tsx                  # Main app component
├── main.tsx                 # Entry point
└── index.css               # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ 
- npm v9+
- Git

### Installation

1. **Clone the repository**
   ```bash
   cd "CureConnect Base Project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   If you encounter SSL certificate issues:
   ```bash
   npm config set strict-ssl false
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   The application will open at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎨 Design Features

### Color Scheme
- **Medical Blue**: Primary color (#0ea5e9)
- **Health Green**: Secondary color (#84cc16)
- **Professional Gray**: Text and backgrounds

### Responsive Design
- Mobile-first approach
- Tablet-optimized interfaces for doctors
- Desktop POS view for pharmacists

### Custom Tailwind Components
- `.btn-primary` - Primary action buttons
- `.btn-secondary` - Secondary actions
- `.btn-outline` - Outline buttons
- `.card-medical` - Reusable card component
- `.input-medical` - Form inputs
- `.badge-medical` - Status badges

## 📝 Available Routes

### Public Routes
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page

### Patient Routes
- `/patient/dashboard` - Patient dashboard
- `/patient/search-doctors` - Find doctors
- `/patient/doctor/:id` - Doctor details
- `/patient/book-appointment` - Book appointment
- `/patient/prescriptions` - My prescriptions
- `/patient/search-medicines` - Find medicines
- `/patient/pharmacies` - Nearby pharmacies
- `/patient/reservation-cart` - Shopping cart
- `/patient/my-reservations` - My reservations

### Doctor Routes
- `/doctor/dashboard` - Doctor dashboard
- `/doctor/queue` - Queue manager
- `/doctor/create-prescription` - Issue prescriptions
- `/doctor/patient-history` - Patient history

### Pharmacist Routes
- `/pharmacist/dashboard` - Pharmacist dashboard
- `/pharmacist/inventory` - Inventory management
- `/pharmacist/bulk-upload` - CSV upload
- `/pharmacist/reservations` - Pending reservations

### Admin Routes
- `/admin/dashboard` - Admin dashboard
- `/admin/verify-users` - Verify doctors/pharmacists
- `/admin/medicines` - Medicine database

## 🔐 User Roles & Access Control

| Role | Features |
|------|----------|
| **Patient** | Dashboard, Doctor Search, Medicine Search, Reservations, Prescriptions |
| **Doctor** | Queue Management, E-Prescriptions, Patient History |
| **Pharmacist** | Inventory Management, Bulk Upload, QR Verification, Reservations |
| **Admin** | User Verification, Medicine Database, System Reports |

## 📋 Feature Checklist

### Implemented ✅
- [x] Landing page with hero section
- [x] Authentication pages (Login/Register)
- [x] Patient dashboard and modules
- [x] Doctor dashboard and modules
- [x] Pharmacist dashboard and modules
- [x] Admin dashboard and modules
- [x] All UI components and layouts
- [x] Responsive design
- [x] Tailwind CSS styling
- [x] Navigation and routing

### To Be Implemented (Backend)
- [ ] API endpoints
- [ ] JWT authentication
- [ ] Database schema implementation
- [ ] Geospatial queries
- [ ] TTL expiry cron jobs
- [ ] QR code generation
- [ ] CSV parsing

## 🎯 Key Functionalities

### Patient Features
- Search doctors by specialization and location
- Book appointments with available time slots
- View and manage digital prescriptions
- Search medicines at nearby pharmacies
- Reserve medicines with QR-code lock
- Track reservations and expiry times

### Doctor Features
- Manage queue with real-time updates
- Issue digital e-prescriptions
- Edit prescriptions (15-minute window)
- Use prescription kits for quick entries
- Access patient history and medical records

### Pharmacist Features
- Manage inventory levels
- Bulk upload medicines via CSV
- Process patient reservations
- Scan QR codes for verification
- Auto-deduce stock upon sale

### Admin Features
- Verify doctor and pharmacist credentials
- Maintain master medicine database
- Monitor system health
- Generate platform reports

## 🎨 UI/UX Highlights

1. **Medical Theme** - Professional healthcare aesthetic
2. **Role-Based Dashboards** - Customized interfaces for each user type
3. **Real-Time Updates** - Live queue tracking and reservations
4. **Mobile Responsive** - Works seamlessly on all devices
5. **Intuitive Navigation** - Easy-to-use menu structure
6. **Visual Feedback** - Toast notifications for actions
7. **Status Badges** - Clear status indicators throughout

## 📞 Demo Credentials

### For Testing
- **Email**: demo@example.com
- **Password**: demo123
- **Roles**: Patient, Doctor, Pharmacist, Admin

## 🔗 API Integration (Upcoming)

The frontend will integrate with backend APIs:
- Authentication: `/api/auth/login`, `/api/auth/register`
- Patient: `/api/patient/*`
- Doctor: `/api/doctor/*`
- Pharmacist: `/api/pharmacy/*`
- Admin: `/api/admin/*`

## 📚 Dependencies

- **react**: Componentbased UI library
- **react-router-dom**: Client-side routing
- **tailwindcss**: Utility-first CSS framework
- **axios**: HTTP client for API calls
- **react-toastify**: Toast notifications
- **lucide-react**: Icon library
- **vite**: Modern build tool

## 🛠️ Development

### Code Style
- Component names: PascalCase
- File names: PascalCase for components
- CSS classes: Tailwind utility classes
- TypeScript for type safety

### Best Practices
- Reusable components
- Custom Tailwind utility classes
- Responsive design mobile-first
- Semantic HTML structure
- Accessible ARIA labels

## 📱 Deployment

### Build Steps
```bash
npm install
npm run build
```

### Hosting Options
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 🐛 Known Issues & Notes

1. SSL Certificate errors during npm install can be resolved by:
   ```bash
   npm config set strict-ssl false
   npm install
   ```

2. All API calls are currently mocked and return placeholder data

3. Authentication flow needs backend integration

## 🤝 Contributing

1. Clone the repository
2. Create a feature branch
3. Make your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is part of an MCA Major Project. All rights reserved.

## 👨‍💻 Project Team

- **Frontend Developer**: [Your Name]
- **Project Type**: MCA Major Project
- **Duration**: [Start Date - End Date]

## 📞 Support

For issues or questions:
- Email: support@cureconnect.com
- Phone: +1 (555) 123-4567

---

**Status**: Frontend Complete ✅ | Backend: In Progress 🚀

**Last Updated**: March 13, 2026

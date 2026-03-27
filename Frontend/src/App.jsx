import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Layouts
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

// Auth Pages
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

// Patient Pages
import PatientDashboard from './pages/Patient/PatientDashboard.jsx'
import SearchDoctors from './pages/Patient/SearchDoctors.jsx'
import DoctorDetails from './pages/Patient/DoctorDetails.jsx'
import BookAppointment from './pages/Patient/BookAppointment.jsx'
import MyPrescriptions from './pages/Patient/MyPrescriptions.jsx'
import SearchMedicines from './pages/Patient/SearchMedicines.jsx'
import PharmacyList from './pages/Patient/PharmacyList.jsx'
import ReservationCart from './pages/Patient/ReservationCart.jsx'
import MyReservations from './pages/Patient/MyReservations.jsx'

// Doctor Pages
import DoctorDashboard from './pages/Doctor/DoctorDashboard.jsx'
import QueueManager from './pages/Doctor/QueueManager.jsx'
import CreatePrescription from './pages/Doctor/CreatePrescription.jsx'
import PatientHistory from './pages/Doctor/PatientHistory.jsx'

// Pharmacist Pages
import PharmacistDashboard from './pages/Pharmacist/PharmacistDashboard.jsx'
import InventoryManagement from './pages/Pharmacist/InventoryManagement.jsx'
import BulkUpload from './pages/Pharmacist/BulkUpload.jsx'
import PendingReservations from './pages/Pharmacist/PendingReservations.jsx'

// Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard.jsx'
import UserVerification from './pages/Admin/UserVerification.jsx'
import MedicineDatabase from './pages/Admin/MedicineDatabase.jsx'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Patient Routes */}
            <Route path="/patient/dashboard" element={<PatientDashboard />} />
            <Route path="/patient/search-doctors" element={<SearchDoctors />} />
            <Route path="/patient/doctor/:id" element={<DoctorDetails />} />
            <Route path="/patient/book-appointment" element={<BookAppointment />} />
            <Route path="/patient/prescriptions" element={<MyPrescriptions />} />
            <Route path="/patient/search-medicines" element={<SearchMedicines />} />
            <Route path="/patient/pharmacies" element={<PharmacyList />} />
            <Route path="/patient/reservation-cart" element={<ReservationCart />} />
            <Route path="/patient/my-reservations" element={<MyReservations />} />

            {/* Doctor Routes */}
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            <Route path="/doctor/queue" element={<QueueManager />} />
            <Route path="/doctor/create-prescription" element={<CreatePrescription />} />
            <Route path="/doctor/patient-history" element={<PatientHistory />} />

            {/* Pharmacist Routes */}
            <Route path="/pharmacist/dashboard" element={<PharmacistDashboard />} />
            <Route path="/pharmacist/inventory" element={<InventoryManagement />} />
            <Route path="/pharmacist/bulk-upload" element={<BulkUpload />} />
            <Route path="/pharmacist/reservations" element={<PendingReservations />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/verify-users" element={<UserVerification />} />
            <Route path="/admin/medicines" element={<MedicineDatabase />} />

            {/* 404 */}
            <Route path="*" element={<div className="text-center py-20">Page not found</div>} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer position="bottom-right" autoClose={3000} />
      </div>
    </Router>
  )
}

export default App

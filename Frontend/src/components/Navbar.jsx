import { Link } from 'react-router-dom'
import { Heart, Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isAuthenticated] = useState(false)
  const [userRole] = useState(null)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-white shadow-medical sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-gradient-to-br from-medical-600 to-health-500 rounded-lg group-hover:shadow-medical transition-shadow">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">CureConnect</h1>
              <p className="text-xs text-gray-500">Healthcare Platform</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {!isAuthenticated ? (
              <>
                <Link to="/" className="text-gray-700 hover:text-medical-600 transition-colors">
                  Home
                </Link>
                <Link to="/login" className="text-gray-700 hover:text-medical-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Register
                </Link>
              </>
            ) : (
              <>
                {userRole === 'patient' && (
                  <>
                    <Link to="/patient/dashboard" className="text-gray-700 hover:text-medical-600">
                      Dashboard
                    </Link>
                    <Link to="/patient/search-doctors" className="text-gray-700 hover:text-medical-600">
                      Doctors
                    </Link>
                    <Link to="/patient/search-medicines" className="text-gray-700 hover:text-medical-600">
                      Medicines
                    </Link>
                    <Link to="/patient/my-reservations" className="text-gray-700 hover:text-medical-600">
                      Reservations
                    </Link>
                  </>
                )}
                {userRole === 'doctor' && (
                  <>
                    <Link to="/doctor/dashboard" className="text-gray-700 hover:text-medical-600">
                      Dashboard
                    </Link>
                    <Link to="/doctor/queue" className="text-gray-700 hover:text-medical-600">
                      Queue
                    </Link>
                    <Link to="/doctor/create-prescription" className="text-gray-700 hover:text-medical-600">
                      Prescribe
                    </Link>
                  </>
                )}
                {userRole === 'pharmacist' && (
                  <>
                    <Link to="/pharmacist/dashboard" className="text-gray-700 hover:text-medical-600">
                      Dashboard
                    </Link>
                    <Link to="/pharmacist/inventory" className="text-gray-700 hover:text-medical-600">
                      Inventory
                    </Link>
                    <Link to="/pharmacist/reservations" className="text-gray-700 hover:text-medical-600">
                      Reservations
                    </Link>
                  </>
                )}
                {userRole === 'admin' && (
                  <>
                    <Link to="/admin/dashboard" className="text-gray-700 hover:text-medical-600">
                      Dashboard
                    </Link>
                    <Link to="/admin/verify-users" className="text-gray-700 hover:text-medical-600">
                      Verify Users
                    </Link>
                  </>
                )}
                <button className="btn-outline text-sm flex items-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col gap-4 mt-4">
              {!isAuthenticated ? (
                <>
                  <Link to="/" className="text-gray-700 hover:text-medical-600">
                    Home
                  </Link>
                  <Link to="/login" className="btn-primary text-center">
                    Login
                  </Link>
                  <Link to="/register" className="btn-outline text-center">
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <button className="btn-outline text-sm text-left flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

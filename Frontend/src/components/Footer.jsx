import { Heart, Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-gradient-to-br from-medical-600 to-health-500 rounded-lg">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
              <h3 className="text-xl font-bold text-white">CureConnect</h3>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Revolutionizing healthcare with seamless OPD management and hyperlocal medicine discovery.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-medical-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-medical-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-medical-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-medical-500 transition-colors">Home</Link></li>
              <li><Link to="/patient/search-doctors" className="hover:text-medical-500 transition-colors">Find Doctors</Link></li>
              <li><Link to="/patient/search-medicines" className="hover:text-medical-500 transition-colors">Find Medicines</Link></li>
              <li><Link to="/" className="hover:text-medical-500 transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* For Patients */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Patients</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/patient/dashboard" className="hover:text-medical-500 transition-colors">Dashboard</Link></li>
              <li><Link to="/patient/my-reservations" className="hover:text-medical-500 transition-colors">My Reservations</Link></li>
              <li><Link to="/patient/prescriptions" className="hover:text-medical-500 transition-colors">My Prescriptions</Link></li>
              <li><a href="/" className="hover:text-medical-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-medical-500 flex-shrink-0" />
                <span>123 Medical Plaza, Healthcare City</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 text-medical-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 text-medical-500 flex-shrink-0" />
                <span>support@cureconnect.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2024 CureConnect. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-medical-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-medical-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-medical-500 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

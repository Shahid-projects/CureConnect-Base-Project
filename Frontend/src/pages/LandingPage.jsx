import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Zap, Users, Award, TrendingUp, Pill, Stethoscope, Calendar } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-medical-50 via-blue-50 to-health-50 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-in">
              <div className="inline-block mb-4">
                <span className="badge-medical bg-medical-100 text-medical-700">✨ Digital Healthcare Revolution</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Healthcare Reimagined with <span className="text-gradient">CureConnect</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Eliminate clinic waiting times, digitize prescriptions, and discover medicines at your nearest pharmacy — all in one smart platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="btn-primary inline-flex items-center justify-center gap-2">
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
                <button className="btn-outline inline-flex items-center justify-center gap-2">
                  Watch Demo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <p className="text-4xl font-bold text-gradient">50K+</p>
                  <p className="text-gray-600 text-sm mt-2">Active Users</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-gradient">500+</p>
                  <p className="text-gray-600 text-sm mt-2">Partner Pharmacies</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-gradient">2M+</p>
                  <p className="text-gray-600 text-sm mt-2">Prescriptions Filled</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-medical-600 to-health-500 rounded-3xl h-96 flex items-center justify-center shadow-medical-lg">
                <div className="text-white text-center p-8">
                  <Stethoscope className="w-24 h-24 mx-auto mb-4 opacity-80" />
                  <p className="text-xl font-semibold">Healthcare at Your Fingertips</p>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 bg-white rounded-2xl shadow-medical p-4 max-w-xs">
                <p className="text-sm text-gray-600">⏱️ <strong>Average wait time reduced by 80%</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features for Everyone</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Designed for patients, doctors, pharmacists, and administrators with role-specific interfaces
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card-medical group">
              <div className="w-14 h-14 bg-medical-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-medical-600 transition-colors">
                <Clock className="w-7 h-7 text-medical-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Queue Management</h3>
              <p className="text-gray-600 mb-4">
                Real-time queue tracking with live token numbers to minimize physical waiting time at clinics.
              </p>
              <a href="#" className="text-medical-600 font-semibold hover:text-medical-700 flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Feature 2 */}
            <div className="card-medical group">
              <div className="w-14 h-14 bg-health-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-health-500 transition-colors">
                <Pill className="w-7 h-7 text-health-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Medicine Discovery</h3>
              <p className="text-gray-600 mb-4">
                Find medicines within 5 km radius, compare prices, check stock availability instantly.
              </p>
              <a href="#" className="text-health-600 font-semibold hover:text-health-700 flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Feature 3 */}
            <div className="card-medical group">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                <Zap className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">E-Prescription System</h3>
              <p className="text-gray-600 mb-4">
                Digital prescriptions with 15-minute edit window to prevent medical errors.
              </p>
              <a href="#" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Feature 4 */}
            <div className="card-medical group">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
                <MapPin className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Hyperlocal Search</h3>
              <p className="text-gray-600 mb-4">
                Advanced geolocation-based search to find nearby pharmacies open at any hour.
              </p>
              <a href="#" className="text-purple-600 font-semibold hover:text-purple-700 flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Feature 5 */}
            <div className="card-medical group">
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                <Calendar className="w-7 h-7 text-red-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">QR Reservations</h3>
              <p className="text-gray-600 mb-4">
                Reserve medicines online with unique QR tokens for up to 2 hours with automatic TTL expiry.
              </p>
              <a href="#" className="text-red-600 font-semibold hover:text-red-700 flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Feature 6 */}
            <div className="card-medical group">
              <div className="w-14 h-14 bg-yellow-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-600 transition-colors">
                <Award className="w-7 h-7 text-yellow-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Verification System</h3>
              <p className="text-gray-600 mb-4">
                Strict admin verification for doctors and pharmacists using license/council numbers.
              </p>
              <a href="#" className="text-yellow-600 font-semibold hover:text-yellow-700 flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">For Every Stakeholder</h2>
            <p className="text-xl text-gray-600">Tailored experiences for patients, doctors, pharmacists, and admins</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Patient Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-medical hover:shadow-medical-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-medical-400 to-medical-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">👤 Patients</h3>
                <ul className="space-y-2 text-gray-600 text-sm mb-6">
                  <li>✓ Find & book doctors</li>
                  <li>✓ View e-prescriptions</li>
                  <li>✓ Reserve medicines</li>
                  <li>✓ Track appointments</li>
                </ul>
                <Link to="/register" className="btn-primary text-sm">
                  Register Now
                </Link>
              </div>
            </div>

            {/* Doctor Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-medical hover:shadow-medical-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-health-400 to-health-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">🩺 Doctors</h3>
                <ul className="space-y-2 text-gray-600 text-sm mb-6">
                  <li>✓ Manage queue</li>
                  <li>✓ Create e-prescriptions</li>
                  <li>✓ Smart prescription kits</li>
                  <li>✓ Edit prescriptions (15 min)</li>
                </ul>
                <Link to="/register" className="btn-primary text-sm">
                  Register Now
                </Link>
              </div>
            </div>

            {/* Pharmacist Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-medical hover:shadow-medical-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">💊 Pharmacists</h3>
                <ul className="space-y-2 text-gray-600 text-sm mb-6">
                  <li>✓ Manage inventory</li>
                  <li>✓ Bulk CSV upload</li>
                  <li>✓ Scan QR tokens</li>
                  <li>✓ Auto stock deduction</li>
                </ul>
                <Link to="/register" className="btn-primary text-sm">
                  Register Now
                </Link>
              </div>
            </div>

            {/* Admin Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-medical hover:shadow-medical-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-purple-400 to-purple-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">⚙️ Admins</h3>
                <ul className="space-y-2 text-gray-600 text-sm mb-6">
                  <li>✓ Verify users</li>
                  <li>✓ Manage medicines</li>
                  <li>✓ System security</li>
                  <li>✓ Master database</li>
                </ul>
                <button className="btn-primary text-sm w-full cursor-not-allowed opacity-50">
                  Admin Access
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose CureConnect?</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-medical-100">
                      <TrendingUp className="h-6 w-6 text-medical-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Efficiency at Scale</h3>
                    <p className="text-gray-600">Handles thousands of concurrent users with real-time data</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-health-100">
                      <Zap className="h-6 w-6 text-health-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Lightning Fast</h3>
                    <p className="text-gray-600">Optimized geospatial queries for instant results</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">User Friendly</h3>
                    <p className="text-gray-600">Role-specific intuitive interfaces for all users</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-purple-100">
                      <Award className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Secure & Verified</h3>
                    <p className="text-gray-600">JWT authentication and strict license verification</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-medical-500 to-health-500 rounded-3xl h-96 flex items-center justify-center shadow-medical-lg">
              <div className="text-white text-center p-8">
                <Stethoscope className="w-24 h-24 mx-auto mb-4 opacity-80" />
                <p className="text-2xl font-bold">Complete Healthcare Ecosystem</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-medical-600 to-health-500 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Healthcare?</h2>
          <p className="text-xl text-white/90 mb-8">Join thousands of patients, doctors, and pharmacists on CureConnect today</p>
          <Link to="/register" className="inline-block bg-white text-medical-600 font-bold px-8 py-4 rounded-medical hover:shadow-medical-lg transition-all duration-300">
            Get Started Now →
          </Link>
        </div>
      </section>
    </div>
  )
}

import { Users, Pill, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">System Administration</h1>
          <p className="text-xl text-white/90">Platform management and monitoring</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Pending Verifications</h3>
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-500 mt-2">Doctors & Pharmacists</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Total Users</h3>
              <Users className="w-6 h-6 text-medical-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">1,234</p>
            <p className="text-sm text-gray-500 mt-2">Active users</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Medicines DB</h3>
              <Pill className="w-6 h-6 text-health-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">5,847</p>
            <p className="text-sm text-gray-500 mt-2">Master records</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Platform Status</h3>
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gradient">100%</p>
            <p className="text-sm text-gray-500 mt-2">Uptime</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Admin Actions</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link to="/admin/verify-users" className="card-medical group hover:shadow-medical-lg cursor-pointer">
            <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors mb-4">
              <Users className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Verify Users</h3>
            <p className="text-gray-600">Review and approve doctor/pharmacist applications</p>
            <span className="badge-medical bg-red-100 text-red-700 mt-4 inline-block">12 Pending</span>
          </Link>

          <Link to="/admin/medicines" className="card-medical group hover:shadow-medical-lg cursor-pointer">
            <div className="w-14 h-14 bg-health-100 rounded-lg flex items-center justify-center group-hover:bg-health-600 transition-colors mb-4">
              <Pill className="w-7 h-7 text-health-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Medicine Database</h3>
            <p className="text-gray-600">Manage and maintain master medicine records</p>
          </Link>

          <div className="card-medical">
            <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">System Reports</h3>
            <p className="text-gray-600">View platform analytics and statistics</p>
          </div>
        </div>
      </section>
    </div>
  )
}

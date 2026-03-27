import { Pill, TrendingUp, Package, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PharmacistDashboard() {
  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">City Pharmacy</h1>
          <p className="text-xl text-white/90">Branch: Main Street | License: PHM-2024-1234</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Total Medicines</h3>
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">234</p>
            <p className="text-sm text-gray-500 mt-2">In stock</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Pending Reservations</h3>
              <Pill className="w-6 h-6 text-medical-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">5</p>
            <p className="text-sm text-gray-500 mt-2">Awaiting pickup</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Today's Sales</h3>
              <TrendingUp className="w-6 h-6 text-health-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">₹12,450</p>
            <p className="text-sm text-gray-500 mt-2">23 transactions</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Low Stock Items</h3>
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">8</p>
            <p className="text-sm text-gray-500 mt-2">Needs reorder</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link to="/pharmacist/inventory" className="card-medical group hover:shadow-medical-lg cursor-pointer">
            <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors mb-4">
              <Package className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Manage Inventory</h3>
            <p className="text-gray-600">Add/update medicines and manage stock levels</p>
          </Link>

          <Link to="/pharmacist/bulk-upload" className="card-medical group hover:shadow-medical-lg cursor-pointer">
            <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors mb-4">
              <Pill className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Bulk Upload</h3>
            <p className="text-gray-600">Upload medicines via CSV file</p>
          </Link>

          <Link to="/pharmacist/reservations" className="card-medical group hover:shadow-medical-lg cursor-pointer">
            <div className="w-14 h-14 bg-medical-100 rounded-lg flex items-center justify-center group-hover:bg-medical-600 transition-colors mb-4">
              <TrendingUp className="w-7 h-7 text-medical-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Reservations</h3>
            <p className="text-gray-600">View and process pending reservations</p>
          </Link>
        </div>
      </section>
    </div>
  )
}

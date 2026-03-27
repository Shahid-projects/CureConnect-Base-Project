import { Calendar, Users, Pill, TrendingUp, Clock, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DoctorDashboard() {
  return (
    <div className="pb-16">
      {/* Hero */}
      <section className=" bg-gradient-to-r from-health-600 to-health-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Dr. Rajesh Kumar</h1>
          <p className="text-xl text-white/90">Cardiology | Downtown Medical Center</p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Today's Appointments</h3>
              <Calendar className="w-6 h-6 text-health-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">8</p>
            <p className="text-sm text-gray-500 mt-2">3 completed, 2 ongoing</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Queue Waiting</h3>
              <Users className="w-6 h-6 text-medical-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">4</p>
            <p className="text-sm text-gray-500 mt-2">Next: Patient #102</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Prescriptions Today</h3>
              <Pill className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-500 mt-2">E-prescriptions issued</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Avg Consultation</h3>
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">15m</p>
            <p className="text-sm text-gray-500 mt-2">Per patient</p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link
            to="/doctor/queue"
            className="card-medical group hover:shadow-medical-lg cursor-pointer"
          >
            <div className="w-14 h-14 bg-medical-100 rounded-lg flex items-center justify-center group-hover:bg-medical-600 transition-colors mb-4">
              <Users className="w-7 h-7 text-medical-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Manage Queue</h3>
            <p className="text-gray-600">View patient appointments and update queue status</p>
          </Link>

          <Link
            to="/doctor/create-prescription"
            className="card-medical group hover:shadow-medical-lg cursor-pointer"
          >
            <div className="w-14 h-14 bg-health-100 rounded-lg flex items-center justify-center group-hover:bg-health-600 transition-colors mb-4">
              <Pill className="w-7 h-7 text-health-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Create Prescription</h3>
            <p className="text-gray-600">Generate and send e-prescriptions to patients</p>
          </Link>

          <Link
            to="/doctor/patient-history"
            className="card-medical group hover:shadow-medical-lg cursor-pointer"
          >
            <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors mb-4">
              <TrendingUp className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Patient History</h3>
            <p className="text-gray-600">View patient medical history and previous records</p>
          </Link>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Last Prescriptions</h2>
        <div className="card-medical">
          <div className="space-y-4">
            {[
              { name: 'Rajiv Kumar', time: '10 mins ago', medicines: '3 medicines' },
              { name: 'Priya Singh', time: '25 mins ago', medicines: '2 medicines' },
              { name: 'Amit Patel', time: '45 mins ago', medicines: '4 medicines' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border-b border-gray-200 last:border-0">
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.medicines}</p>
                </div>
                <p className="text-sm text-gray-500">{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

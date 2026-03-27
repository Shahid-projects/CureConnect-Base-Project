import { Calendar, Clock, Heart, TrendingUp, Pill, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PatientDashboard() {
  const sections = [
    {
      id: 1,
      title: 'Schedule Appointment',
      description: 'Find and book appointments with qualified doctors',
      icon: Calendar,
      link: '/patient/search-doctors',
      color: 'medical',
    },
    {
      id: 2,
      title: 'Find Medicines',
      description: 'Search and reserve medicines from nearby pharmacies',
      icon: Pill,
      link: '/patient/search-medicines',
      color: 'health',
    },
    {
      id: 3,
      title: 'My Prescriptions',
      description: 'View and manage all your digital prescriptions',
      icon: Heart,
      link: '/patient/prescriptions',
      color: 'red',
    },
    {
      id: 4,
      title: 'My Reservations',
      description: 'Track your medicine reservations and pickup status',
      icon: Clock,
      link: '/patient/my-reservations',
      color: 'purple',
    },
  ]

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Your Health Hub</h1>
            <p className="text-xl text-white/90">
              Manage your appointments, prescriptions, and medicine orders all in one place
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Upcoming Appointments</h3>
              <Calendar className="w-6 h-6 text-medical-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">2</p>
            <p className="text-sm text-gray-500 mt-2">Next appointment: Today at 3:00 PM</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Pending Prescriptions</h3>
              <Heart className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">1</p>
            <p className="text-sm text-gray-500 mt-2">From Dr. Smith</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Active Reservations</h3>
              <Pill className="w-6 h-6 text-health-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">3</p>
            <p className="text-sm text-gray-500 mt-2">Ready for pickup</p>
          </div>

          <div className="card-medical">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-600">Total Spent</h3>
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">₹4,250</p>
            <p className="text-sm text-gray-500 mt-2">This month</p>
          </div>
        </div>
      </section>

      {/* Main Actions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Quick Actions</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <Link
                key={section.id}
                to={section.link}
                className="card-medical group hover:shadow-medical-lg cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-medical-100 rounded-lg flex items-center justify-center group-hover:bg-medical-600 transition-colors">
                    <Icon className="w-7 h-7 text-medical-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-medical-600 group-hover:translate-x-1 transition-transform">→</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{section.title}</h3>
                <p className="text-gray-600">{section.description}</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Recent Activity</h2>
        <div className="card-medical">
          <div className="space-y-4">
            {[
              { type: 'prescription', text: 'New prescription from Dr. Sarah Johnson', time: '2 hours ago' },
              { type: 'reservation', text: 'Medicine reserved at City Pharmacy', time: '5 hours ago' },
              { type: 'appointment', text: 'Appointment confirmed with Dr. Rajesh', time: '1 day ago' },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center gap-4 pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'prescription' ? 'bg-red-600' :
                  activity.type === 'reservation' ? 'bg-health-600' :
                  'bg-medical-600'
                }`}></div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold">{activity.text}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

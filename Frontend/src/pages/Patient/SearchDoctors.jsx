import { useState } from 'react'
import { Search, MapPin, Star, Filter, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SearchDoctors() {
  const [searchTerm, setSearchTerm] = useState('')
  const [specialty, setSpecialty] = useState('')
  const [location, setLocation] = useState('')

  const doctors = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      specialty: 'Cardiology',
      rating: 4.8,
      reviews: 156,
      consultationFee: 500,
      location: 'Downtown Medical Center',
      distance: '2.3 km',
      availability: 'Available Today',
    },
    {
      id: 2,
      name: 'Dr. Sanjana Patel',
      specialty: 'Neurology',
      rating: 4.9,
      reviews: 203,
      consultationFee: 600,
      location: 'Health Plaza',
      distance: '1.8 km',
      availability: 'Available Tomorrow',
    },
    {
      id: 3,
      name: 'Dr. Anita Singh',
      specialty: 'Pediatrics',
      rating: 4.7,
      reviews: 89,
      consultationFee: 400,
      location: 'Child Care Hospital',
      distance: '3.1 km',
      availability: 'Available Today',
    },
  ]

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Find & Book Doctors</h1>
          <p className="text-xl text-white/90">Search for qualified healthcare professionals</p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {/* Search */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Search Doctor</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Dr. Name, Specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-medical pl-10"
              />
            </div>
          </div>

          {/* Specialty */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Specialty</label>
            <select value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="input-medical">
              <option value="">All Specialties</option>
              <option value="cardiology">Cardiology</option>
              <option value="neurology">Neurology</option>
              <option value="pediatrics">Pediatrics</option>
              <option value="general">General Practice</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="input-medical pl-10"
              />
            </div>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button className="btn-primary w-full flex items-center justify-center gap-2">
              <Filter className="w-5 h-5" />
              Search
            </button>
          </div>
        </div>

        {/* Results */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Doctors ({doctors.length})</h2>
        <div className="space-y-4">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="card-medical hover:shadow-medical-lg transition-all">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{doctor.name}</h3>
                  <p className="text-gray-600 mb-3">{doctor.specialty}</p>

                  <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-medical-600" />
                      {doctor.location} • {doctor.distance}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {doctor.rating} ({doctor.reviews} reviews)
                    </div>
                    <div className="text-medical-600 font-semibold">₹{doctor.consultationFee} Consultation</div>
                  </div>

                  <div className="inline-block badge-medical bg-green-100 text-green-700">
                    {doctor.availability}
                  </div>
                </div>

                <Link
                  to={`/patient/doctor/${doctor.id}`}
                  className="btn-primary flex-shrink-0 w-full md:w-auto"
                >
                  View & Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

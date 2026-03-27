import { useParams } from 'react-router-dom'
import { Calendar, Clock, MapPin, Star, Award, Users, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DoctorDetails() {
  const { id } = useParams()

  const doctor = {
    id,
    name: 'Dr. Rajesh Kumar',
    specialty: 'Cardiology',
    bio: 'Dr. Rajesh Kumar is a renowned cardiologist with over 15 years of experience in treating cardiovascular diseases. He has successfully handled over 10,000 patient consultations.',
    qualifications: ['MD (Medicine)', 'DM (Cardiology)', 'Fellowship in Interventional Cardiology'],
    experience: '15+ years',
    rating: 4.8,
    reviews: 156,
    consultationFee: 500,
    location: 'Downtown Medical Center, Room 401',
    distance: '2.3 km',
    availability: ['Today, 3:00 PM', 'Today, 4:30 PM', 'Tomorrow, 10:00 AM', 'Tomorrow, 2:00 PM'],
    languages: ['English', 'Hindi', 'Marathi'],
    specializations: ['Heart Attack', 'Hypertension', 'Arrhythmia', 'Preventive Cardiology'],
  }

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/patient/search-doctors" className="text-white/80 hover:text-white mb-4 inline-flex items-center gap-2">
            ← Back to Doctors
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Doctor Card */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Main Info */}
          <div className="md:col-span-2">
            <div className="card-medical mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
              <p className="text-2xl text-medical-600 font-semibold mb-4">{doctor.specialty}</p>

              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{doctor.rating}</span>
                  <span className="text-gray-600">({doctor.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">{doctor.experience} experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">2,500+ patients</span>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">{doctor.bio}</p>

              {/* Qualifications */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Qualifications</h3>
                <ul className="space-y-2 text-gray-700">
                  {doctor.qualifications.map((q, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-medical-600 rounded-full"></div>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specializations */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Specializations</h3>
                <div className="flex flex-wrap gap-2">
                  {doctor.specializations.map((s, idx) => (
                    <span key={idx} className="badge-medical bg-medical-100 text-medical-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="card-medical">
              <h3 className="font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-medical-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{doctor.location}</p>
                    <p className="text-gray-600 text-sm">Distance: {doctor.distance}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((lang, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Booking */}
          <div className="md:col-span-1">
            <div className="card-medical sticky top-24">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">₹{doctor.consultationFee}</h3>
              <p className="text-gray-600 mb-6">Consultation Fee</p>

              <h4 className="font-semibold text-gray-900 mb-4">Available Slots</h4>
              <div className="space-y-2 mb-6">
                {doctor.availability.map((slot, idx) => (
                  <button
                    key={idx}
                    className="w-full p-3 border-2 border-medical-200 rounded-lg hover:bg-medical-50 hover:border-medical-600 transition-all text-left"
                  >
                    <div className="flex items-center gap-2 text-gray-900 font-semibold">
                      <Clock className="w-4 h-4" />
                      {slot}
                    </div>
                  </button>
                ))}
              </div>

              <Link to="/patient/book-appointment" className="btn-primary w-full mb-3">
                Book Appointment
              </Link>
              <button className="btn-outline w-full">
                Message Doctor
              </button>

              <div className="mt-6 p-4 bg-medical-50 rounded-lg border border-medical-200">
                <div className="flex gap-2 text-sm text-medical-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p>Consultation will be conducted via video call or phone</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

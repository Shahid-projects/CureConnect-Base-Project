import { useState } from 'react'
import { Calendar, Clock, Users, MessageSquare } from 'lucide-react'

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    doctor: '',
    date: '',
    time: '',
    reason: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // API call
  }

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Book an Appointment</h1>
          <p className="text-xl text-white/90">Schedule your consultation</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card-medical">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step indicator */}
            <div className="flex gap-2 mb-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`h-2 flex-1 rounded-full transition-all ${i <= 1 ? 'bg-medical-600' : 'bg-gray-200'}`}></div>
              ))}
            </div>

            {/* Doctor Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Select Doctor</label>
              <select name="doctor" value={formData.doctor} onChange={handleChange} className="input-medical" required>
                <option value="">Choose a doctor</option>
                <option value="dr-rajesh">Dr. Rajesh Kumar - Cardiology</option>
                <option value="dr-sanjana">Dr. Sanjana Patel - Neurology</option>
                <option value="dr-anita">Dr. Anita Singh - Pediatrics</option>
              </select>
            </div>

            {/* Date & Time */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Select Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="date" name="date" value={formData.date} onChange={handleChange} className="input-medical pl-12" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Select Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="time" name="time" value={formData.time} onChange={handleChange} className="input-medical pl-12" required />
                </div>
              </div>
            </div>

            {/* Reason */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Reason for Consultation</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Brief description of your health concern..."
                rows={4}
                className="input-medical resize-none"
              />
            </div>

            {/* Consent */}
            <label className="flex items-start gap-3 p-4 bg-medical-50 rounded-lg border border-medical-200">
              <input type="checkbox" className="w-5 h-5 mt-0.5" required />
              <span className="text-sm text-gray-700">
                I understand that this appointment will be conducted via video call or phone. I have read the privacy policy.
              </span>
            </label>

            {/* Submit */}
            <button type="submit" className="btn-primary w-full">
              Confirm Booking
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

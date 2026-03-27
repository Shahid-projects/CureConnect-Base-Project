import { User, Calendar, FileText, AlertCircle } from 'lucide-react'

export default function PatientHistory() {
  const patientHistory = {
    name: 'Rajiv Kumar',
    age: 45,
    phone: '9876543210',
    lastVisit: '2024-03-10',
    previousVisits: [
      { id: 1, date: '2024-03-10', condition: 'Hypertension', notes: 'BP: 140/90 mm Hg' },
      { id: 2, date: '2024-02-28', condition: 'Fever', notes: 'Temperature: 101°F' },
      { id: 3, date: '2024-02-15', condition: 'Follow-up', notes: 'Condition improving' },
    ],
    currentMedicines: ['Amlodipine 5mg', 'Lisinopril 10mg'],
    allergies: 'Penicillin',
  }

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Patient History</h1>
          <p className="text-xl text-white/90">View patient medical records and consultation history</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Patient Info Sidebar */}
          <div className="lg:col-span-1">
            <div className="card-medical mb-6 sticky top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                <div className="w-16 h-16 bg-medical-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-medical-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{patientHistory.name}</h3>
                  <p className="text-gray-600">{patientHistory.age} years</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-600 uppercase">Phone</p>
                  <p className="font-semibold text-gray-900">{patientHistory.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase">Last Visit</p>
                  <p className="font-semibold text-gray-900">{new Date(patientHistory.lastVisit).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase">Current Medicines</p>
                  <div className="space-y-1 mt-2">
                    {patientHistory.currentMedicines.map((med, idx) => (
                      <p key={idx} className="text-sm text-gray-700">✓ {med}</p>
                    ))}
                  </div>
                </div>
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-xs text-red-600 uppercase font-semibold mb-1">Allergies</p>
                  <p className="text-sm text-red-700 font-semibold">{patientHistory.allergies}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="card-medical mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-medical-600" />
                Consultation History
              </h2>

              <div className="space-y-6">
                {patientHistory.previousVisits.map((visit, idx) => (
                  <div key={visit.id} className="border-l-4 border-medical-600 pl-6 pb-6 relative">
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-medical-600 rounded-full"></div>

                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{visit.condition}</h3>
                      <span className="text-sm text-gray-600">{new Date(visit.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-700 mb-3">{visit.notes}</p>

                    <div className="flex gap-2">
                      <button className="btn-secondary text-sm">View Prescription</button>
                      <button className="btn-outline text-sm">View Notes</button>
                    </div>

                    {idx < patientHistory.previousVisits.length - 1 && (
                      <div className="mt-6 pt-6 border-t border-gray-200"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Important Notice */}
            <div className="p-6 bg-yellow-50 border-l-4 border-yellow-600 rounded-lg flex gap-4">
              <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-900 mb-1">Important Note</h3>
                <p className="text-sm text-yellow-800">
                  Patient has penicillin allergy. Avoid prescribing penicillin-based antibiotics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

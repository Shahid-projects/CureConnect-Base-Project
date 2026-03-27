import { FileText, Download, Clock, User, Pill } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function MyPrescriptions() {
  const navigate = useNavigate()

  const downloadPdf = (prescription) => {
    const content = `Prescription for ${prescription.condition}\nDoctor: ${prescription.doctorName}\nDate: ${prescription.date}\n\nMedicines:\n${prescription.medicines.join('\n')}`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${prescription.condition.replace(/\s+/g, '_')}_prescription.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const reserveMedicines = (prescription) => {
    navigate('/patient/search-medicines')
  }

  const prescriptions = [
    {
      id: 1,
      doctorName: 'Dr. Rajesh Kumar',
      date: '2024-03-10',
      condition: 'Hypertension',
      medicines: ['Amlodipine 5mg', 'Lisinopril 10mg'],
      status: 'Active',
    },
    {
      id: 2,
      doctorName: 'Dr. Sanjana Patel',
      date: '2024-03-05',
      condition: 'Migraine',
      medicines: ['Sumatriptan 50mg', 'Paracetamol 500mg'],
      status: 'Completed',
    },
  ]

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">My Prescriptions</h1>
          <p className="text-xl text-white/90">View and manage your digital prescriptions</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {prescriptions.map((prescription) => (
            <div key={prescription.id} className="card-medical">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 pb-6 border-b">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{prescription.condition}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-medical-600" />
                      {prescription.doctorName}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-medical-600" />
                      {new Date(prescription.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 md:mt-0">
                  <span className={`badge-medical ${prescription.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                    {prescription.status}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Pill className="w-5 h-5 text-medical-600" />
                  Medicines
                </h4>
                <div className="space-y-2">
                  {prescription.medicines.map((medicine, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700 bg-gray-50 p-3 rounded-lg">
                      <div className="w-2 h-2 bg-medical-600 rounded-full"></div>
                      {medicine}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => downloadPdf(prescription)}
                  className="btn-primary flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                <button
                  onClick={() => reserveMedicines(prescription)}
                  className="btn-secondary flex items-center gap-2"
                >
                  <Pill className="w-4 h-4" />
                  Reserve Medicines
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

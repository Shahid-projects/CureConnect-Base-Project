import { useState } from 'react'
import { Plus, X, Clock, Check } from 'lucide-react'

export default function CreatePrescription() {
  const [medicines, setMedicines] = useState([])
  const [newMedicine, setNewMedicine] = useState({ name: '', dosage: '', frequency: '', duration: '' })
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    condition: '',
    advise: '',
    followUp: '',
  })

  const addMedicine = () => {
    if (newMedicine.name) {
      setMedicines([...medicines, { ...newMedicine, id: Date.now() }])
      setNewMedicine({ name: '', dosage: '', frequency: '', duration: '' })
    }
  }

  const removeMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // API call
  }

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-health-600 to-health-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Create Prescription</h1>
          <p className="text-xl text-white/90">Issue digital e-prescriptions to patients</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Patient Info */}
          <div className="card-medical">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Patient Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Patient Name</label>
                <input
                  type="text"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  className="input-medical"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="input-medical"
                  required
                />
              </div>
            </div>
          </div>

          {/* Condition */}
          <div className="card-medical">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Medical Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Condition/Diagnosis</label>
                <input
                  type="text"
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                  placeholder="e.g., Hypertension, Fever, etc."
                  className="input-medical"
                  required
                />
              </div>
            </div>
          </div>

          {/* Medicines */}
          <div className="card-medical">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Medicines</h3>

            {/* Add Medicine Form */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6 border-2 border-dashed border-gray-300">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Medicine Name</label>
                  <input
                    type="text"
                    value={newMedicine.name}
                    onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                    placeholder="e.g., Aspirin"
                    className="input-medical"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Dosage</label>
                  <input
                    type="text"
                    value={newMedicine.dosage}
                    onChange={(e) => setNewMedicine({ ...newMedicine, dosage: e.target.value })}
                    placeholder="e.g., 500mg"
                    className="input-medical"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Frequency</label>
                  <select value={newMedicine.frequency} onChange={(e) => setNewMedicine({ ...newMedicine, frequency: e.target.value })} className="input-medical">
                    <option value="">Select frequency</option>
                    <option value="1-0-0">1-0-0 (Once daily)</option>
                    <option value="1-0-1">1-0-1 (Twice daily)</option>
                    <option value="1-1-1">1-1-1 (Three times)</option>
                    <option value="0-0-1">0-0-1 (Night)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Duration</label>
                  <input
                    type="text"
                    value={newMedicine.duration}
                    onChange={(e) => setNewMedicine({ ...newMedicine, duration: e.target.value })}
                    placeholder="e.g., 7 days"
                    className="input-medical"
                  />
                </div>
              </div>

              <button type="button" onClick={addMedicine} className="btn-secondary w-full flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" />
                Add Medicine
              </button>
            </div>

            {/* Added Medicines List */}
            {medicines.length > 0 && (
              <div className="space-y-3">
                {medicines.map((med) => (
                  <div key={med.id} className="p-4 bg-gray-50 rounded-lg flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{med.name} -  {med.dosage}</p>
                      <p className="text-sm text-gray-600">{med.frequency} for {med.duration}</p>
                    </div>
                    <button type="button" onClick={() => removeMedicine(med.id)} className="text-red-600 hover:text-red-700">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Advice */}
          <div className="card-medical">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Additional Information</h3>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Doctor's Advice & Lifestyle Tips</label>
              <textarea
                value={formData.advise}
                onChange={(e) => setFormData({ ...formData, advise: e.target.value })}
                rows={4}
                placeholder="e.g., Rest, hydration, diet recommendations..."
                className="input-medical resize-none"
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Follow-up Date</label>
              <input
                type="date"
                value={formData.followUp}
                onChange={(e) => setFormData({ ...formData, followUp: e.target.value })}
                className="input-medical"
              />
            </div>
          </div>

          {/* Note */}
          <div className="p-4 bg-medical-50 border border-medical-200 rounded-lg flex gap-3">
            <Clock className="w-5 h-5 text-medical-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-medical-700">
              <strong>Edit Window:</strong> You can edit this prescription up to 15 minutes after creation.
            </p>
          </div>

          {/* Submit */}
          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
            <Check className="w-5 h-5" />
            Issue Prescription
          </button>
        </form>
      </section>
    </div>
  )
}

import { useState } from 'react'
import { Search, MapPin, Pill, Check, Clock, MapPin as MapPinIcon } from 'lucide-react'

export default function SearchMedicines() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMedicines, setSelectedMedicines] = useState([])

  const medicines = [
    { id: 1, name: 'Aspirin 75mg', generic: 'Acetylsalicylic Acid', brand: 'Aspirin', quantity: 'Bottle of 30' },
    { id: 2, name: 'Paracetamol 500mg', generic: 'Paracetamol', brand: 'Crocin', quantity: 'Strip of 10' },
    { id: 3, name: 'Ibuprofen 400mg', generic: 'Ibuprofen', brand: 'Brufen', quantity: 'Bottle of 20' },
    { id: 4, name: 'Amlodipine 5mg', generic: 'Amlodipine Besylate', brand: 'Norvasc', quantity: 'Strip of 14' },
    { id: 5, name: 'Lisinopril 10mg', generic: 'Lisinopril', brand: 'Zestril', quantity: 'Strip of 10' },
  ]

  const handleAddMedicine = (id) => {
    setSelectedMedicines([...selectedMedicines, id.toString()])
  }

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-health-600 to-health-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Find Medicines</h1>
          <p className="text-xl text-white/90">Search and reserve medicines from nearby pharmacies</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Search Medicine</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Medicine name, brand, or generic..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-medical pl-12"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Search Radius</label>
            <select className="input-medical">
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
              <option value="20">Within 20 km</option>
            </select>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Medicines</h2>
        <div className="space-y-4">
          {medicines.map((medicine) => (
            <div key={medicine.id} className="card-medical">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{medicine.name}</h3>
                  <div className="space-y-1 text-gray-600 text-sm mb-3">
                    <p><strong>Generic:</strong> {medicine.generic}</p>
                    <p><strong>Brand:</strong> {medicine.brand}</p>
                    <p><strong>Pack Size:</strong> {medicine.quantity}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-medical bg-health-100 text-health-700 flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      Available at 5 pharmacies
                    </span>
                    <span className="badge-medical bg-blue-100 text-blue-700">Price: ₹150-200</span>
                  </div>
                </div>

                <button
                  onClick={() => handleAddMedicine(medicine.id)}
                  className="btn-secondary flex-shrink-0 w-full md:w-auto flex items-center gap-2"
                >
                  <Pill className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

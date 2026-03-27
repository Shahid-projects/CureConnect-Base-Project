import { useState } from 'react'
import { Plus, Edit2, Trash2, Search } from 'lucide-react'

export default function MedicineDatabase() {
  const [medicines, setMedicines] = useState([
    { id: 1, name: 'Aspirin', generic: 'Acetylsalicylic Acid', manufacturer: 'Bayer', category: 'Pain Relief' },
    { id: 2, name: 'Paracetamol', generic: 'Paracetamol', manufacturer: 'GlaxoSmithKline', category: 'Pain Relief' },
    { id: 3, name: 'Ibuprofen', generic: 'Ibuprofen', manufacturer: 'Pfizer', category: 'Pain Relief' },
    { id: 4, name: 'Amlodipine', generic: 'Amlodipine Besylate', manufacturer: 'Pfizer', category: 'Blood Pressure' },
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [newMedicine, setNewMedicine] = useState({ name: '', generic: '', manufacturer: '', category: '' })

  const addMedicine = (e) => {
    e.preventDefault()
    if (newMedicine.name) {
      setMedicines([...medicines, { ...newMedicine, id: Date.now() }])
      setNewMedicine({ name: '', generic: '', manufacturer: '', category: '' })
      setShowAddForm(false)
    }
  }

  const deleteMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id))
  }

  const filteredMedicines = medicines.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.generic.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Medicine Database</h1>
          <p className="text-xl text-white/90">Manage master medicine records</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Add Form */}
        {showAddForm && (
          <div className="card-medical mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Add New Medicine</h3>
            <form onSubmit={addMedicine} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Brand Name"
                  value={newMedicine.name}
                  onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                  className="input-medical"
                  required
                />
                <input
                  type="text"
                  placeholder="Generic Name"
                  value={newMedicine.generic}
                  onChange={(e) => setNewMedicine({ ...newMedicine, generic: e.target.value })}
                  className="input-medical"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Manufacturer"
                  value={newMedicine.manufacturer}
                  onChange={(e) => setNewMedicine({ ...newMedicine, manufacturer: e.target.value })}
                  className="input-medical"
                  required
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newMedicine.category}
                  onChange={(e) => setNewMedicine({ ...newMedicine, category: e.target.value })}
                  className="input-medical"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">Add to Database</button>
                <button type="button" onClick={() => setShowAddForm(false)} className="btn-outline flex-1">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Search & Add */}
        <div className="card-medical mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Search Medicine</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or generic..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-medical pl-12"
                />
              </div>
            </div>
            <button onClick={() => setShowAddForm(!showAddForm)} className="btn-secondary flex items-center gap-2 w-full md:w-auto">
              <Plus className="w-4 h-4" />
              Add Medicine
            </button>
          </div>
        </div>

        {/* Medicines Table */}
        <div className="card-medical">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Master Medicine Database ({filteredMedicines.length})</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Brand Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Generic Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Manufacturer</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredMedicines.map((medicine) => (
                  <tr key={medicine.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-4 font-semibold text-gray-900">{medicine.name}</td>
                    <td className="py-4 px-4 text-gray-700">{medicine.generic}</td>
                    <td className="py-4 px-4 text-gray-700">{medicine.manufacturer}</td>
                    <td className="py-4 px-4">
                      <span className="badge-medical bg-blue-100 text-blue-700">{medicine.category}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button className="text-blue-600 hover:text-blue-700 mr-3">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => deleteMedicine(medicine.id)} className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

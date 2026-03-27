import { useState } from 'react'
import { Plus, Trash2, Edit2, AlertCircle } from 'lucide-react'

export default function InventoryManagement() {
  const [medicines, setMedicines] = useState([
    { id: 1, name: 'Aspirin 75mg', brand: 'Bayer', quantity: 45, price: 120, threshold: 20 },
    { id: 2, name: 'Paracetamol 500mg', brand: 'Crocin', quantity: 12, price: 85, threshold: 15 },
    { id: 3, name: 'Ibuprofen 400mg', brand: 'Brufen', quantity: 8, price: 95, threshold: 10 },
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newMedicine, setNewMedicine] = useState({ name: '', brand: '', quantity: 0, price: 0, threshold: 0 })

  const addMedicine = (e) => {
    e.preventDefault()
    if (newMedicine.name) {
      setMedicines([...medicines, { ...newMedicine, id: Date.now() }])
      setNewMedicine({ name: '', brand: '', quantity: 0, price: 0, threshold: 0 })
      setShowAddForm(false)
    }
  }

  const deleteMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id))
  }

  const lowStockItems = medicines.filter(m => m.quantity <= m.threshold)

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Inventory Management</h1>
          <p className="text-xl text-white/90">Manage your medicine stock levels</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Add Medicine Form */}
        {showAddForm && (
          <div className="card-medical mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Add New Medicine</h3>
            <form onSubmit={addMedicine} className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Medicine Name"
                  value={newMedicine.name}
                  onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                  className="input-medical"
                  required
                />
                <input
                  type="text"
                  placeholder="Brand Name"
                  value={newMedicine.brand}
                  onChange={(e) => setNewMedicine({ ...newMedicine, brand: e.target.value })}
                  className="input-medical"
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={newMedicine.price}
                  onChange={(e) => setNewMedicine({ ...newMedicine, price: Number(e.target.value) })}
                  className="input-medical"
                  required
                />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="number"
                  placeholder="Quantity"
                  value={newMedicine.quantity}
                  onChange={(e) => setNewMedicine({ ...newMedicine, quantity: Number(e.target.value) })}
                  className="input-medical"
                  required
                />
                <input
                  type="number"
                  placeholder="Reorder Threshold"
                  value={newMedicine.threshold}
                  onChange={(e) => setNewMedicine({ ...newMedicine, threshold: Number(e.target.value) })}
                  className="input-medical"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">Add</button>
                <button type="button" onClick={() => setShowAddForm(false)} className="btn-outline flex-1">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Warning */}
        {lowStockItems.length > 0 && (
          <div className="p-6 bg-red-50 border-l-4 border-red-600 rounded-lg mb-8 flex gap-4">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-2">Low Stock Alert</h3>
              <p className="text-sm text-red-800 mb-2">{lowStockItems.length} medicine(s) are running low on stock:</p>
              <ul className="text-sm text-red-800 space-y-1">
                {lowStockItems.map(m => (
                  <li key={m.id}>• {m.name}: {m.quantity} units (threshold: {m.threshold})</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Inventory Table */}
        <div className="card-medical">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Current Inventory</h2>
            <button onClick={() => setShowAddForm(!showAddForm)} className="btn-secondary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Medicine
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Medicine</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Brand</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Price</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Quantity</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Threshold</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Status</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map((medicine) => (
                  <tr key={medicine.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-4 font-semibold text-gray-900">{medicine.name}</td>
                    <td className="py-4 px-4 text-gray-700">{medicine.brand}</td>
                    <td className="py-4 px-4 text-right text-gray-900">₹{medicine.price}</td>
                    <td className="py-4 px-4 text-right">
                      <span className="font-semibold text-gray-900">{medicine.quantity}</span>
                    </td>
                    <td className="py-4 px-4 text-right text-gray-600">{medicine.threshold}</td>
                    <td className="py-4 px-4 text-center">
                      {medicine.quantity <= medicine.threshold ? (
                        <span className="badge-medical bg-red-100 text-red-700">Low Stock</span>
                      ) : (
                        <span className="badge-medical bg-green-100 text-green-700">In Stock</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button className="text-purple-600 hover:text-purple-700 mr-3">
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

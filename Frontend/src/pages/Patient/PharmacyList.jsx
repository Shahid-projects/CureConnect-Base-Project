import { MapPin, Clock, Star, ShoppingCart, Phone } from 'lucide-react'

export default function PharmacyList() {
  const pharmacies = [
    {
      id: 1,
      name: 'City Pharmacy',
      address: 'Main Street, Downtown',
      distance: '1.2 km',
      rating: 4.6,
      reviews: 234,
      isOpen: true,
      availability: 'Open until 10 PM',
      stock: { 'Aspirin 75mg': 25, 'Paracetamol 500mg': 50 },
    },
    {
      id: 2,
      name: 'Health Plus Pharmacy',
      address: 'Health Plaza Center',
      distance: '2.1 km',
      rating: 4.8,
      reviews: 156,
      isOpen: true,
      availability: 'Open 24 Hours',
      stock: { 'Aspirin 75mg': 15, 'Paracetamol 500mg': 35 },
    },
    {
      id: 3,
      name: 'Medicare Pharmacy',
      address: 'Hospital Road',
      distance: '3.5 km',
      rating: 4.4,
      reviews: 89,
      isOpen: false,
      availability: 'Closes at 9 PM',
      stock: { 'Aspirin 75mg': 0, 'Paracetamol 500mg': 20 },
    },
  ]

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-health-600 to-health-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Nearby Pharmacies</h1>
          <p className="text-xl text-white/90">Find pharmacies near you with stock availability</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {pharmacies.map((pharmacy) => (
            <div key={pharmacy.id} className="card-medical hover:shadow-medical-lg">
              <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{pharmacy.name}</h3>
                    <span className={`badge-medical ${pharmacy.isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {pharmacy.isOpen ? '✓ Open' : '✗ Closed'}
                    </span>
                  </div>

                  <div className="space-y-2 text-gray-600 mb-4 text-sm">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-medical-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p>{pharmacy.address}</p>
                        <p className="font-semibold text-gray-900">{pharmacy.distance} away</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-medical-600" />
                      {pharmacy.availability}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{pharmacy.rating}</span>
                      <span className="text-gray-500">({pharmacy.reviews} reviews)</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-2">Medicine Stock:</p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(pharmacy.stock).map(([medicine, quantity]) => (
                        <span key={medicine} className={`text-xs px-3 py-1 rounded-full ${
                          quantity > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {medicine}: {quantity > 0 ? `${quantity} in stock` : 'Out of stock'}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 w-full md:w-auto">
                  <button className="btn-primary flex items-center justify-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Reserve Now
                  </button>
                  <button className="btn-outline flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call
                  </button>
                  <button className="btn-outline flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Directions
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

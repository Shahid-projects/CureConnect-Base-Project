import { ShoppingCart, X, MapPin, Clock, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ReservationCart() {
  const cartItems = [
    { id: 1, medicine: 'Aspirin 75mg', quantity: 2, price: 150, pharmacy: 'City Pharmacy' },
    { id: 2, medicine: 'Paracetamol 500mg', quantity: 1, price: 120, pharmacy: 'City Pharmacy' },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.05
  const total = subtotal + tax

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-health-600 to-health-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Reservation Cart</h1>
          <p className="text-xl text-white/90">Review your medicine reservations</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="card-medical">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Medicines ({cartItems.length})</h2>

              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.medicine}</h3>
                      <p className="text-sm text-gray-600">Pharmacy: {item.pharmacy}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">₹{item.price * item.quantity}</p>
                      <button className="text-red-600 hover:text-red-700 mt-2">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/patient/search-medicines" className="btn-outline w-full mt-6">
                Add More Medicines
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card-medical sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (5%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                <span>Total</span>
                <span className="text-medical-600">₹{total.toFixed(2)}</span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="p-4 bg-medical-50 rounded-lg border border-medical-200">
                  <div className="flex gap-3 text-sm text-medical-700">
                    <Clock className="w-5 h-5 flex-shrink-0" />
                    <p><strong>2-hour pickup window:</strong> Medicines reserved for 2 hours from confirmation</p>
                  </div>
                </div>

                <div className="p-4 bg-health-50 rounded-lg border border-health-200">
                  <div className="flex gap-3 text-sm text-health-700">
                    <MapPin className="w-5 h-5 flex-shrink-0" />
                    <p><strong>Pickup Location:</strong> City Pharmacy, Main Street</p>
                  </div>
                </div>
              </div>

              <button className="btn-primary w-full mb-3">
                Confirm Reservation
              </button>
              <Link to="/patient/search-medicines" className="btn-outline w-full text-center">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

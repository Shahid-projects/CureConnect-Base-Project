import { useState } from 'react'
import { Clock, MapPin, QrCode, CheckCircle, AlertCircle } from 'lucide-react'

export default function MyReservations() {
  const [activeReservation, setActiveReservation] = useState(null)

  const reservations = [
    {
      id: 1,
      medicine: 'Aspirin 75mg',
      quantity: 2,
      pharmacy: 'City Pharmacy',
      price: 300,
      status: 'Ready for Pickup',
      qrCode: '5f7e9c2b',
      expiresAt: '2 hours',
      reservedAt: '2024-03-10 10:30 AM',
    },
    {
      id: 2,
      medicine: 'Paracetamol 500mg',
      quantity: 1,
      pharmacy: 'Health Plus Pharmacy',
      price: 120,
      status: 'Confirmed',
      qrCode: '4d6f8a1x',
      expiresAt: '45 minutes',
      reservedAt: '2024-03-10 09:15 AM',
    },
    {
      id: 3,
      medicine: 'Ibuprofen 400mg',
      quantity: 3,
      pharmacy: 'Medicare Pharmacy',
      price: 450,
      status: 'Completed',
      qrCode: '3c5e7b9y',
      expiresAt: 'Expired',
      reservedAt: '2024-03-09 02:00 PM',
    },
  ]

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">My Reservations</h1>
          <p className="text-xl text-white/90">Track your medicine reservations and QR codes</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {reservations.map((reservation) => (
            <div key={reservation.id} className="card-medical">
              <div className="grid md:grid-cols-4 gap-6 items-start">
                {/* Info */}
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{reservation.medicine}</h3>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-medical-600" />
                      {reservation.pharmacy}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-medical-600" />
                      <span>Reserved: {reservation.reservedAt}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-medical-600" />
                      <span>Expires in: {reservation.expiresAt}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <span className="badge-medical bg-gray-100 text-gray-700">Qty: {reservation.quantity}</span>
                    <span className={`badge-medical ${
                      reservation.status === 'Ready for Pickup' ? 'bg-green-100 text-green-700' :
                      reservation.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {reservation.status}
                    </span>
                  </div>
                </div>

                {/* QR Code */}
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mb-2">
                    <QrCode className="w-16 h-16 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-600 text-center font-mono">{reservation.qrCode}</p>
                </div>

                {/* Price & Actions */}
                <div className="text-right">
                  <p className="text-3xl font-bold text-gray-900 mb-4">₹{reservation.price}</p>
                  <div className="space-y-2">
                    {reservation.status === 'Ready for Pickup' && (
                      <>
                        <button
                          onClick={() => setActiveReservation(reservation)}
                          className="btn-primary w-full text-sm"
                        >
                          Show QR Code
                        </button>
                        <button
                          onClick={() => window.open(
                            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(reservation.pharmacy)}`,
                            '_blank'
                          )}
                          className="btn-secondary w-full text-sm"
                        >
                          Get Directions
                        </button>
                      </>
                    )}
                    {reservation.status === 'Confirmed' && (
                      <button
                        onClick={() => alert('Your reservation is currently being processed.')}
                        className="btn-primary w-full text-sm"
                      >
                        Processing
                      </button>
                    )}
                    {reservation.status === 'Completed' && (
                      <button
                        onClick={() => alert(`Receipt: ${reservation.medicine} ▪ ₹${reservation.price}`)}
                        className="btn-outline w-full text-sm"
                      >
                        View Receipt
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

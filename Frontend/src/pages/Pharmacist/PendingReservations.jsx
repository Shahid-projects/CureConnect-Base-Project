import { Clock, CheckCircle, User, Pill, QrCode } from 'lucide-react'

export default function PendingReservations() {
  const reservations = [
    {
      id: 1,
      patientName: 'Rajiv Kumar',
      medicine: 'Aspirin 75mg',
      quantity: 2,
      qrCode: '5f7e9c2b',
      reservedAt: '2024-03-10 10:30 AM',
      expiresAt: '12:30 PM',
      status: 'Pending',
    },
    {
      id: 2,
      patientName: 'Priya Singh',
      medicine: 'Paracetamol 500mg',
      quantity: 1,
      qrCode: '4d6f8a1x',
      reservedAt: '2024-03-10 10:45 AM',
      expiresAt: '12:45 PM',
      status: 'Pending',
    },
    {
      id: 3,
      patientName: 'Amit Patel',
      medicine: 'Ibuprofen 400mg',
      quantity: 3,
      qrCode: '3c5e7b9y',
      reservedAt: '2024-03-10 11:00 AM',
      expiresAt: '1:00 PM',
      status: 'Ready for Pickup',
    },
  ]

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Pending Reservations</h1>
          <p className="text-xl text-white/90">Process patient medicine reservations and verify QR codes</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {reservations.map((reservation) => (
            <div key={reservation.id} className="card-medical">
              <div className="grid md:grid-cols-5 gap-6 items-start">
                {/* Patient Info */}
                <div className="md:col-span-2">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{reservation.patientName}</h3>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Pill className="w-4 h-4 text-purple-600" />
                      {reservation.medicine} x {reservation.quantity}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-purple-600" />
                      Expires at: {reservation.expiresAt}
                    </div>
                  </div>

                  <span className={`badge-medical ${
                    reservation.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {reservation.status}
                  </span>
                </div>

                {/* QR Code */}
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mb-2">
                    <QrCode className="w-12 h-12 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-600 text-center font-mono">{reservation.qrCode}</p>
                </div>

                {/* Actions */}
                <div className="md:col-span-2 space-y-2">
                  {reservation.status === 'Pending' && (
                    <>
                      <button className="btn-secondary w-full flex items-center justify-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4" />
                        Mark as Ready
                      </button>
                      <button className="btn-outline w-full text-sm">
                        Verify QR Code
                      </button>
                      <button className="btn-outline w-full text-sm text-red-600 hover:bg-red-50">
                        Cancel Reservation
                      </button>
                    </>
                  )}
                  {reservation.status === 'Ready for Pickup' && (
                    <>
                      <button className="btn-primary w-full flex items-center justify-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4" />
                        Complete Sale
                      </button>
                      <button className="btn-outline w-full text-sm">
                        Send Notification
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

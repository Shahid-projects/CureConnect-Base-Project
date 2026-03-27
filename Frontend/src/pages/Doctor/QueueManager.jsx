import { useState } from 'react'
import { Clock, User, CheckCircle, AlertCircle } from 'lucide-react'

export default function QueueManager() {
  const [queue, setQueue] = useState([
    { id: 101, name: 'Rajiv Kumar', age: 45, phone: '9876543210', status: 'In Cabin', checkInTime: '2:15 PM' },
    { id: 102, name: 'Priya Singh', age: 32, phone: '9876543211', status: 'Waiting', checkInTime: '2:30 PM' },
    { id: 103, name: 'Amit Patel', age: 52, phone: '9876543212', status: 'Waiting', checkInTime: '2:45 PM' },
    { id: 104, name: 'Zara Khan', age: 28, phone: '9876543213', status: 'Completed', checkInTime: '1:45 PM' },
  ])

  const updateStatus = (id, newStatus) => {
    setQueue(queue.map(p => p.id === id ? { ...p, status: newStatus } : p))
  }

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-medical-600 to-medical-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Queue Manager</h1>
          <p className="text-xl text-white/90">Manage today's patient appointments</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {['Waiting', 'In Cabin', 'Completed', 'No-Show'].map((status) => (
            <div key={status} className="card-medical">
              <p className="text-gray-600 text-sm mb-2">{status}</p>
              <p className="text-3xl font-bold text-gray-900">
                {queue.filter(p => p.status === status).length}
              </p>
            </div>
          ))}
        </div>

        <div className="card-medical">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Today's Queue</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Token</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Patient Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Age</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Check In</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {queue.map((patient) => (
                  <tr key={patient.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <span className="badge-medical bg-medical-100 text-medical-700 font-bold">
                        #{patient.id}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-gray-900">{patient.name}</p>
                      <p className="text-sm text-gray-600">{patient.phone}</p>
                    </td>
                    <td className="py-4 px-4 text-gray-900">{patient.age}</td>
                    <td className="py-4 px-4 text-gray-900">{patient.checkInTime}</td>
                    <td className="py-4 px-4">
                      <span className={`badge-medical ${
                        patient.status === 'Waiting' ? 'bg-yellow-100 text-yellow-700' :
                        patient.status === 'In Cabin' ? 'bg-blue-100 text-blue-700' :
                        patient.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {patient.status === 'Waiting' && (
                        <button
                          onClick={() => updateStatus(patient.id, 'In Cabin')}
                          className="text-medical-600 font-semibold hover:text-medical-700"
                        >
                          Call In
                        </button>
                      )}
                      {patient.status === 'In Cabin' && (
                        <button
                          onClick={() => updateStatus(patient.id, 'Completed')}
                          className="text-green-600 font-semibold hover:text-green-700"
                        >
                          Mark Done
                        </button>
                      )}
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

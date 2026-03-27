import { useState } from 'react'
import { CheckCircle, XCircle, FileText, User } from 'lucide-react'

export default function UserVerification() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      type: 'Doctor',
      email: 'rajesh@example.com',
      clinic: 'Downtown Medical Center',
      license: 'DL-2024-123456',
      status: 'Pending',
      submittedAt: '2024-03-10 10:30 AM',
    },
    {
      id: 2,
      name: 'City Pharmacy',
      type: 'Pharmacist',
      email: 'pharmacy@example.com',
      clinic: 'Main Street, City',
      license: 'PL-2024-789012',
      status: 'Pending',
      submittedAt: '2024-03-09 02:15 PM',
    },
  ])

  const approveUser = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: 'Approved' } : u))
  }

  const rejectUser = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: 'Rejected' } : u))
  }

  const pendingUsers = users.filter(u => u.status === 'Pending')

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">User Verification</h1>
          <p className="text-xl text-white/90">Review and approve doctor and pharmacist applications</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card-medical mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Pending Verifications</h3>
          <p className="text-gray-600">{pendingUsers.length} applications awaiting approval</p>
        </div>

        <div className="space-y-6">
          {users.map((user) => (
            <div key={user.id} className="card-medical">
              <div className="grid md:grid-cols-5 gap-6 items-start">
                {/* User Info */}
                <div className="md:col-span-2">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
                      <p className="text-sm text-gray-600">{user.type}</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Organization:</strong> {user.clinic}</p>
                    <p><strong>License #:</strong> {user.license}</p>
                    <p><strong>Applied:</strong> {user.submittedAt}</p>
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Documents</h4>
                  <div className="space-y-2">
                    <button className="w-full p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-gray-700 font-semibold text-sm">
                      <FileText className="w-4 h-4" />
                      View License
                    </button>
                    <button className="w-full p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-gray-700 font-semibold text-sm">
                      <FileText className="w-4 h-4" />
                      View Certificate
                    </button>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="md:col-span-2">
                  <p className="font-semibold text-gray-900 mb-3">Status</p>
                  <span className={`badge-medical mb-4 inline-block ${
                    user.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    user.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {user.status}
                  </span>

                  {user.status === 'Pending' && (
                    <div className="space-y-2">
                      <button
                        onClick={() => approveUser(user.id)}
                        className="w-full btn-secondary text-sm flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => rejectUser(user.id)}
                        className="w-full btn-outline text-sm text-red-600 hover:bg-red-50 flex items-center justify-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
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

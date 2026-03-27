import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Mail, Lock, Phone, MapPin, Eye, EyeOff, CheckCircle, AlertCircle, Upload } from 'lucide-react'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [role, setRole] = useState('patient')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    confirmPassword: '',
    role: 'patient',
    // Doctor fields
    specialization: '',
    clinicName: '',
    licenseNumber: '',
    // Pharmacist fields
    pharmacyName: '',
    pharmacyLicense: '',
    // Common
    acceptTerms: false,
  })

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? e.target.checked : value,
    })
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      setLoading(true)
      // API call would go here
      setTimeout(() => setLoading(false), 1000)
    }
  }

  const roleDescriptions = {
    patient: 'For patients seeking healthcare services',
    doctor: 'For medical professionals (requires verification)',
    pharmacist: 'For pharmacy owners (requires verification)',
    admin: 'System administrator (invite only)',
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-50 to-blue-50 py-12 px-4">
      <div className="w-full max-w-2xl mx-auto">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-medical-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Join CureConnect</h1>
            <p className="text-gray-600">Create your account and start using our platform</p>

            {/* Progress */}
            <div className="flex gap-2 justify-center mt-6 mb-8">
              <div className={`h-2 w-12 rounded-full transition-all ${step === 1 ? 'bg-medical-600' : 'bg-gray-300'}`}></div>
              <div className={`h-2 w-12 rounded-full transition-all ${step === 2 ? 'bg-medical-600' : 'bg-gray-300'}`}></div>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            {step === 1 ? (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">Select Your Role</label>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {['patient', 'doctor', 'pharmacist', 'admin'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setRole(r)
                          setFormData({ ...formData, role: r })
                        }}
                        className={`p-4 rounded-lg text-sm font-medium transition-all text-left ${
                          role === r
                            ? 'bg-medical-100 border-2 border-medical-600 text-medical-900'
                            : 'bg-gray-100 border-2 border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-semibold">
                          {r === 'patient' && '👤 Patient'}
                          {r === 'doctor' && '🩺 Doctor'}
                          {r === 'pharmacist' && '💊 Pharmacist'}
                          {r === 'admin' && '⚙️ Admin'}
                        </div>
                        <div className="text-xs mt-1 opacity-75">{roleDescriptions[r]}</div>
                      </button>
                    ))}
                  </div>

                  {role === 'admin' && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3 mb-4">
                      <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-yellow-800">
                        Admin accounts are invitation-only. Please contact support.
                      </p>
                    </div>
                  )}
                </div>

                {/* Basic Info */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Dr. John Doe"
                      className="input-medical pl-12"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="input-medical pl-12"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 123-4567"
                        className="input-medical pl-12"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Location Area</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="City, State"
                        className="input-medical pl-12"
                        required
                      />
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Continue to Security Settings
                </button>
              </>
            ) : (
              <>
                {/* Step 2: Role-specific fields and security */}
                {role === 'doctor' && (
                  <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900">Medical Information</h3>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Specialization</label>
                      <select
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleChange}
                        className="input-medical"
                        required
                      >
                        <option value="">Select Specialization</option>
                        <option value="general">General Practice</option>
                        <option value="cardiology">Cardiology</option>
                        <option value="neurology">Neurology</option>
                        <option value="pediatrics">Pediatrics</option>
                        <option value="orthopedics">Orthopedics</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Clinic Name</label>
                      <input
                        type="text"
                        name="clinicName"
                        value={formData.clinicName}
                        onChange={handleChange}
                        placeholder="Your Clinic Name"
                        className="input-medical"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Medical License Number</label>
                      <input
                        type="text"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleChange}
                        placeholder="License #"
                        className="input-medical"
                        required
                      />
                    </div>
                  </div>
                )}

                {role === 'pharmacist' && (
                  <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900">Pharmacy Information</h3>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Pharmacy Name</label>
                      <input
                        type="text"
                        name="pharmacyName"
                        value={formData.pharmacyName}
                        onChange={handleChange}
                        placeholder="Your Pharmacy Name"
                        className="input-medical"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Pharmacy License Number</label>
                      <input
                        type="text"
                        name="pharmacyLicense"
                        value={formData.pharmacyLicense}
                        onChange={handleChange}
                        placeholder="License #"
                        className="input-medical"
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a strong password"
                      className="input-medical pl-12 pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <div className="mt-2 text-xs text-gray-600 space-y-1">
                    <div className="flex items-center gap-2">
                      {formData.password.length >= 8 ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                      )}
                      Minimum 8 characters
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter your password"
                      className="input-medical pl-12 pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3 p-4 bg-medical-50 rounded-lg border border-medical-200">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleChange}
                    className="w-5 h-5 mt-0.5"
                    required
                  />
                  <span className="text-sm text-gray-700">
                    I agree to the Terms of Service and Privacy Policy. I also understand that my credentials will be verified by admin.
                  </span>
                </label>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !formData.acceptTerms}
                    className="btn-primary flex-1"
                  >
                    {loading ? 'Creating Account...' : 'Complete Registration'}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-medical-600 font-semibold hover:text-medical-700">
              Sign in instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

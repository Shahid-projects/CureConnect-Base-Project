import { useState } from 'react'
import { Upload, CheckCircle, AlertCircle } from 'lucide-react'

export default function BulkUpload() {
  const [uploadStatus, setUploadStatus] = useState('idle')
  const [fileName, setFileName] = useState('')

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      setUploadStatus('uploading')
      // Simulate upload
      setTimeout(() => setUploadStatus('success'), 2000)
    }
  }

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Bulk Upload</h1>
          <p className="text-xl text-white/90">Upload medicines using CSV files</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Upload Area */}
        <div className="card-medical mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload CSV File</h2>

          <div className="border-2 border-dashed border-purple-300 rounded-lg p-12 text-center hover:border-purple-600 transition-colors bg-purple-50">
            <Upload className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Drag and drop your CSV file here</h3>
            <p className="text-gray-600 mb-6">or click to select from your computer</p>

            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
              id="csvUpload"
            />
            <label htmlFor="csvUpload" className="btn-primary inline-block cursor-pointer">
              Choose File
            </label>

            {fileName && (
              <p className="mt-4 text-sm text-gray-600">
                Selected file: <strong>{fileName}</strong>
              </p>
            )}
          </div>

          {/* Upload Status */}
          {uploadStatus === 'uploading' && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
              <div className="w-6 h-6 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-blue-700 font-semibold">Uploading...</p>
            </div>
          )}

          {uploadStatus === 'success' && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <p className="text-green-700 font-semibold">Upload successful!</p>
                <p className="text-sm text-green-600">245 medicines imported and 8 updated</p>
              </div>
            </div>
          )}
        </div>

        {/* CSV Format Guide */}
        <div className="card-medical">
          <h3 className="text-xl font-bold text-gray-900 mb-6">CSV Format Requirements</h3>

          <div className="bg-gray-50 p-6 rounded-lg mb-6 border-2 border-gray-200">
            <p className="text-sm text-gray-700 mb-4 font-mono">
              name,brand,dosage,quantity,price,threshold
            </p>

            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>Example:</strong> <br />
                Aspirin,Bayer,75mg,100,120,20
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Column Details:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li><strong>name:</strong> Medical/generic name of the medicine</li>
                <li><strong>brand:</strong> Brand name of the medicine</li>
                <li><strong>dosage:</strong> Strength (e.g., 75mg, 500mg)</li>
                <li><strong>quantity:</strong> Number of units in stock</li>
                <li><strong>price:</strong> Selling price per unit</li>
                <li><strong>threshold:</strong> Reorder level</li>
              </ul>
            </div>
          </div>

          <button className="btn-secondary w-full mt-6">
            Download Sample CSV Template
          </button>
        </div>

        {/* Tips */}
        <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-4">
          <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-900 mb-2">Important Tips:</h4>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>✓ File must be in CSV format</li>
              <li>✓ Maximum 1000 medicines per file</li>
              <li>✓ Duplicate medicines will update existing records</li>
              <li>✓ Check for errors before uploading</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

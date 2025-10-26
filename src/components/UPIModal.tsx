import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'

interface UPIModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: () => void
}

export default function UPIModal({ isOpen, onClose, onSubmit }: UPIModalProps) {
  const [upiId, setUpiId] = useState('')

  if (!isOpen) return null

  const handleSubmit = () => {
    if (upiId.trim()) {
      onSubmit()
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-3xl font-bold text-center mb-8">UPI ID</h2>

        <div className="mb-8">
          <input
            type="text"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            placeholder="Enter your UPI ID"
            className="w-full py-4 px-6 bg-sage rounded-full text-center text-lg focus:outline-none focus:ring-2 focus:ring-sage-dark"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-4 bg-sage text-gray-800 rounded-full text-xl font-semibold hover:bg-sage-dark transition-all"
        >
          Continue
        </button>

        <button
          onClick={onClose}
          className="absolute bottom-4 left-4 p-3 border-2 border-gray-300 rounded-full hover:bg-gray-100 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

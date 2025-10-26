import { Check } from 'lucide-react'

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content text-center" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
            <Check className="w-16 h-16 text-white" strokeWidth={3} />
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-4">Payment Successful</h2>
        <p className="text-gray-600 mb-8">
          Your order has been placed successfully. Thank you for your purchase!
        </p>

        <button
          onClick={onClose}
          className="btn-primary px-12 py-3"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

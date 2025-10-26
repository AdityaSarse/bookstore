import { ArrowLeft } from 'lucide-react'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectUPI: () => void
  onSelectQR: () => void
}

export default function PaymentModal({ isOpen, onClose, onSelectUPI, onSelectQR }: PaymentModalProps) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-3xl font-bold text-center mb-8">PAYMENT OPTION</h2>

        <div className="space-y-4">
          <button
            onClick={onSelectUPI}
            className="w-full py-4 bg-sage text-gray-800 rounded-full text-xl font-semibold hover:bg-sage-dark transition-all"
          >
            UPI
          </button>

          <button
            onClick={onSelectQR}
            className="w-full py-4 bg-sage text-gray-800 rounded-full text-xl font-semibold hover:bg-sage-dark transition-all"
          >
            SCAN & PAY
          </button>
        </div>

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

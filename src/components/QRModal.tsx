import { ArrowLeft } from 'lucide-react'

interface QRModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function QRModal({ isOpen, onClose, onSuccess }: QRModalProps) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-3xl font-bold text-center mb-8">SCAN QR</h2>

        <div className="flex justify-center mb-8">
          <div className="w-64 h-64 bg-white p-4 rounded-lg shadow-lg">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <rect width="100" height="100" fill="white"/>
              <g fill="black">
                <rect x="10" y="10" width="5" height="5"/>
                <rect x="20" y="10" width="5" height="5"/>
                <rect x="30" y="10" width="5" height="5"/>
                <rect x="40" y="10" width="5" height="5"/>
                <rect x="50" y="10" width="5" height="5"/>
                <rect x="60" y="10" width="5" height="5"/>
                <rect x="70" y="10" width="5" height="5"/>
                <rect x="10" y="20" width="5" height="5"/>
                <rect x="70" y="20" width="5" height="5"/>
                <rect x="10" y="30" width="5" height="5"/>
                <rect x="30" y="30" width="5" height="5"/>
                <rect x="50" y="30" width="5" height="5"/>
                <rect x="70" y="30" width="5" height="5"/>
                <rect x="10" y="40" width="5" height="5"/>
                <rect x="30" y="40" width="5" height="5"/>
                <rect x="50" y="40" width="5" height="5"/>
                <rect x="70" y="40" width="5" height="5"/>
                <rect x="10" y="50" width="5" height="5"/>
                <rect x="30" y="50" width="5" height="5"/>
                <rect x="50" y="50" width="5" height="5"/>
                <rect x="70" y="50" width="5" height="5"/>
                <rect x="10" y="60" width="5" height="5"/>
                <rect x="70" y="60" width="5" height="5"/>
                <rect x="10" y="70" width="5" height="5"/>
                <rect x="20" y="70" width="5" height="5"/>
                <rect x="30" y="70" width="5" height="5"/>
                <rect x="40" y="70" width="5" height="5"/>
                <rect x="50" y="70" width="5" height="5"/>
                <rect x="60" y="70" width="5" height="5"/>
                <rect x="70" y="70" width="5" height="5"/>
              </g>
            </svg>
          </div>
        </div>

        <button
          onClick={onSuccess}
          className="w-full py-4 bg-sage text-gray-800 rounded-full text-xl font-semibold hover:bg-sage-dark transition-all"
        >
          Payment Complete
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

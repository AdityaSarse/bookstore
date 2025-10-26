import { X } from 'lucide-react'

interface CartItem {
  id: number
  title: string
  price: number
  quantity: number
  image: string
}

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onRemove: (id: number) => void
  onCheckout: () => void
}

export default function CartModal({ isOpen, onClose, items, onRemove, onCheckout }: CartModalProps) {
  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-center text-gray-500 py-8">Your cart is empty</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-600">$ {item.price.toFixed(2)} USD</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold">{item.quantity}</span>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-red-500 hover:text-red-700 underline text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6 pt-4 border-t">
              <span className="text-xl font-semibold">Subtotal</span>
              <span className="text-xl font-bold">$ {subtotal.toFixed(2)} USD</span>
            </div>

            <button
              onClick={onCheckout}
              className="w-full btn-primary py-4 text-lg rounded-full"
            >
              Check Out
            </button>
          </>
        )}
      </div>
    </div>
  )
}

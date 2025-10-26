import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Minus, Plus } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import CartModal from '../components/CartModal'
import PaymentModal from '../components/PaymentModal'
import UPIModal from '../components/UPIModal'
import QRModal from '../components/QRModal'
import SuccessModal from '../components/SuccessModal'

interface CartItem {
  id: number
  title: string
  price: number
  quantity: number
  image: string
}

export default function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)
  const [isUPIOpen, setIsUPIOpen] = useState(false)
  const [isQROpen, setIsQROpen] = useState(false)
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)

  const book = {
    id: parseInt(id || '1'),
    title: 'A Million To One',
    author: 'Tony Faggioli',
    category: 'Self Help',
    length: 252,
    published: '08 September 2020',
    isbn: '978-9-390-16626-8',
    price: 6.99,
    originalPrice: 9.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/b3746e48132849e4bb6f58e35b2f43b4.png',
    description: "Detective Napoleon Villa's latest case is spiraling out of control. Drawing on his skills, he battles to save former suspect Kyle Fasano from becoming the next victim. Yet no amount of training or experience could prepare him for the latest twist in the investigation.",
    longDescription: "Some victories come at a high price. For Kyle Fasano, that price is a headlong fall into a hell he never truly believed in. Now, a living soul trapped in a land of death and terror, he desperately seeks escape, only to learn that the worst hell of all can be the one that lives inside us. Meanwhile, the dedicated Gray Man, an agent of heaven, faces shock and defiance at the loss of his charge. In a million-to-one leap of faith, he goes after Kyle to save him, even though the effort is likely suicidal. As the Gray Man and his ally, Detective Napoleon Villa, descend into the depths, they discover horrors neither could have imagined."
  }

  const handleAddToCart = () => {
    const newItem: CartItem = {
      id: book.id,
      title: book.title,
      price: book.price,
      quantity: quantity,
      image: book.image
    }
    setCartItems([...cartItems, newItem])
    setIsCartOpen(true)
  }

  const handleRemoveFromCart = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const handleCheckout = () => {
    setIsCartOpen(false)
    setIsPaymentOpen(true)
  }

  const handleSelectUPI = () => {
    setIsPaymentOpen(false)
    setIsUPIOpen(true)
  }

  const handleSelectQR = () => {
    setIsPaymentOpen(false)
    setIsQROpen(true)
  }

  const handleUPISubmit = () => {
    setIsUPIOpen(false)
    setIsSuccessOpen(true)
    setCartItems([])
  }

  const handleQRSuccess = () => {
    setIsQROpen(false)
    setIsSuccessOpen(true)
    setCartItems([])
  }

  const handleSuccessClose = () => {
    setIsSuccessOpen(false)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header onCartClick={() => setIsCartOpen(true)} cartItemCount={cartItems.length} />

      <div className="container mx-auto px-4 py-12">
        <button onClick={() => navigate(-1)} className="back-button mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="flex justify-center">
            <img
              src={book.image}
              alt={book.title}
              className="w-full max-w-md shadow-2xl rounded-lg"
            />
          </div>

          <div>
            <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-6">-{book.author}</p>
            
            <p className="text-gray-700 mb-6 leading-relaxed">{book.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold">$ {book.price} USD</span>
              <span className="text-xl text-gray-400 line-through">$ {book.originalPrice} USD</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border-2 border-gray-300 rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-100 rounded-l-full transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-8 py-2 font-semibold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-gray-100 rounded-r-full transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1 py-3">
                Add To Cart
              </button>
            </div>

            <div className="space-y-2 mb-8">
              <p><strong>Author:</strong> {book.author}</p>
              <p><strong>Category:</strong> <span className="underline cursor-pointer">{book.category}</span></p>
              <p><strong>Length:</strong> {book.length}</p>
              <p><strong>Published:</strong> {book.published}</p>
              <p><strong>ISBN:</strong> {book.isbn}</p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">Description</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{book.description}</p>
          <p className="text-gray-700 leading-relaxed">{book.longDescription}</p>
        </div>
      </div>

      <Footer />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSelectUPI={handleSelectUPI}
        onSelectQR={handleSelectQR}
      />

      <UPIModal
        isOpen={isUPIOpen}
        onClose={() => setIsUPIOpen(false)}
        onSubmit={handleUPISubmit}
      />

      <QRModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        onSuccess={handleQRSuccess}
      />

      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={handleSuccessClose}
      />
    </div>
  )
}

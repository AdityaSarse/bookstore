import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import CartModal from '../components/CartModal'

interface CartItem {
  id: number
  title: string
  price: number
  quantity: number
  image: string
}

const SAMPLE_BOOKS = [
  {
    id: 1,
    title: 'The Dragon Princess',
    author: 'Author Name',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/eb337ce13aa0425aa4f0e7f248c7cd15.png',
  },
  {
    id: 2,
    title: 'The Dance Of Destiny',
    author: 'Author Name',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/a8d0c4c227f7458883856c1a400e3544.png',
  },
  {
    id: 3,
    title: 'The Goldfinch',
    author: 'Donna Tartt',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/f83248273035471cb98ef76aa3cdbaab.png',
  },
  {
    id: 4,
    title: 'When The Doves Disappeared',
    author: 'Sofi Oksanen',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/c30922eb83644dbcbc286fff63ff16f4.png',
  },
]

const NEW_ARRIVALS = [
  {
    id: 5,
    title: 'A Million To One',
    author: 'Tony Faggioli',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/b3746e48132849e4bb6f58e35b2f43b4.png',
  },
  {
    id: 6,
    title: 'Tales Under The Purple Sky',
    author: 'Author Name',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/eefa20ea3d55460db96d38220e475b7f.jpg',
  },
  {
    id: 7,
    title: 'The Garden Of Words',
    author: 'Makoto Shinkai',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/21003af3e5dc45359021b266075b44b4.png',
  },
  {
    id: 8,
    title: 'Monster',
    author: 'Naoki Urasawa',
    price: 6.99,
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/e254fdff26cb4581861da7ebef1777a9.jpg',
  },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [email, setEmail] = useState('')

  const handleRemoveFromCart = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const handleCheckout = () => {
    setIsCartOpen(false)
    navigate('/book/1')
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for subscribing!')
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header onCartClick={() => setIsCartOpen(true)} cartItemCount={cartItems.length} />

      {/* Hero Section */}
      <section className="py-20 bg-sage relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Find your next great read at our online book store
              </h1>
              <div className="flex gap-4">
                <button onClick={() => navigate('/shop')} className="btn-primary">
                  Explore
                </button>
                <button onClick={() => navigate('/register')} className="btn-primary">
                  Sign up
                </button>
              </div>
            </div>
            <div className="flex justify-center gap-4">
              <img
                src="/different-winter.png"
                alt="Book cover"
                className="w-40 md:w-48 shadow-2xl rounded-lg transform hover:scale-105 transition-transform"
              />
              <img
                src="/rebirth-of-you.png"
                alt="Book cover"
                className="w-40 md:w-48 shadow-2xl rounded-lg transform hover:scale-105 transition-transform"
              />
            </div>
          </div>

          <div className="mt-16 bg-white rounded-full px-8 py-4 inline-flex items-center gap-4 shadow-lg">
            <button className="bg-black text-white px-6 py-2 rounded-full">REVIEW</button>
            <div className="flex gap-2">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
            </div>
          </div>
          <p className="mt-4 text-gray-700 max-w-2xl">
            Find captivating stories, knowledge, and adventures. From classics to bestsellers, there's something for everyone
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gray-200 h-64 rounded-lg"></div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Welcome to Book River. Empowering Minds through the Transformative</p>
              <h2 className="text-4xl font-bold mb-6">Introducing Our Bookstore and Community</h2>
              <p className="text-gray-700 mb-8">
                Welcome to Book River. Empowering Minds through the Transformative power of books and ideas. Our mission is to create a welcoming space where curiosity meets community. We believe that reading opens doors to new perspectives and ideas.
              </p>
              <button className="px-8 py-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all flex items-center gap-2">
                About us <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12">Explore Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Biography', 'Novel', 'Novel', 'Self Help'].map((category, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-200 to-pink-200 p-8 rounded-lg text-center cursor-pointer hover:shadow-lg transition-all"
                style={{
                  background: idx === 0 ? 'linear-gradient(to br, #E9D5FF, #F3E8FF)' :
                             idx === 1 ? 'linear-gradient(to br, #9CA3AF, #6B7280)' :
                             idx === 2 ? 'linear-gradient(to br, #FDE68A, #FCD34D)' :
                             'linear-gradient(to br, #FCA5A5, #F87171)'
                }}
              >
                <h3 className="text-xl font-bold mb-4">{category}</h3>
                <button className="px-6 py-2 bg-white rounded-full text-sm hover:bg-gray-100 transition-all flex items-center gap-2 mx-auto">
                  Shop now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Books */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-sm text-gray-600">Trending</span>
              <h2 className="text-4xl font-bold">Popular Books</h2>
            </div>
            <button className="px-6 py-2 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all flex items-center gap-2">
              See all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SAMPLE_BOOKS.map((book) => (
              <div
                key={book.id}
                onClick={() => navigate(`/book/${book.id}`)}
                className="book-card cursor-pointer"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full aspect-[2/3] object-cover rounded-lg mb-4 shadow-lg"
                />
                <h3 className="font-bold text-lg mb-1">{book.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{book.author}</p>
                <p className="text-lg font-semibold">$ {book.price} USD</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <span className="text-sm text-gray-600 px-6 py-2 border border-gray-400 rounded-full">Latest Collection</span>
            <h2 className="text-4xl font-bold mt-4">New Arrival Books</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {NEW_ARRIVALS.map((book) => (
              <div
                key={book.id}
                onClick={() => navigate(`/book/${book.id}`)}
                className="book-card cursor-pointer"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full aspect-[2/3] object-cover rounded-lg mb-4 shadow-lg"
                />
                <h3 className="font-bold text-lg mb-1">{book.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{book.author}</p>
                <p className="text-lg font-semibold">$ {book.price} USD</p>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <button className="px-6 py-2 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all flex items-center gap-2">
              See all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-sage">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Start Your Reading Journey Now!</h2>
            <p className="text-gray-700 mb-8">
              Subscribe for Readster's latest news, updates, and curated content
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-4 max-w-xl mx-auto">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="w-full pl-12 pr-4 py-4 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  )
}

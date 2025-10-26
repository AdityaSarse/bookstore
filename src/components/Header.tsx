import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingCart, User, ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface HeaderProps {
  onCartClick?: () => void
  cartItemCount?: number
}

export default function Header({ onCartClick, cartItemCount = 0 }: HeaderProps) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [isBooksDropdownOpen, setIsBooksDropdownOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${searchQuery}`)
    }
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img 
              src="/readify-logo.png" 
              alt="READIFY" 
              className="h-10 md:h-12"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <div 
              className="relative"
              onMouseEnter={() => setIsBooksDropdownOpen(true)}
              onMouseLeave={() => setIsBooksDropdownOpen(false)}
            >
              <button className="text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1">
                Books
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {isBooksDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[150px]">
                  <Link 
                    to="/category/novel" 
                    className="block px-4 py-2 text-gray-700 hover:bg-sage-light transition-colors"
                  >
                    Novel
                  </Link>
                  <Link 
                    to="/category/self-help" 
                    className="block px-4 py-2 text-gray-700 hover:bg-sage-light transition-colors"
                  >
                    Self Help
                  </Link>
                  <Link 
                    to="/category/biography" 
                    className="block px-4 py-2 text-gray-700 hover:bg-sage-light transition-colors"
                  >
                    Biography
                  </Link>
                </div>
              )}
            </div>

            <Link to="/shop" className="text-gray-700 hover:text-gray-900 transition-colors">
              Shop
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-gray-900 transition-colors">
              About us
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-gray-900 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search books"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-sage"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </form>

            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            <Link
              to="/profile"
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

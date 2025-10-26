import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Profile() {
  const navigate = useNavigate()
  
  const user = {
    name: 'Sophie Martin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie',
    address: '47 Green Street, Camden Town, London NW1 0LG, UK'
  }

  const purchases = [
    {
      id: 1,
      title: 'The Psychology of Money',
      price: 6.99,
      quantity: 3,
      image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/eb337ce13aa0425aa4f0e7f248c7cd15.png'
    },
    {
      id: 2,
      title: 'The Richest Man In Babylon',
      price: 6.99,
      quantity: 3,
      image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/a8d0c4c227f7458883856c1a400e3544.png'
    }
  ]

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="text-center mb-12">
            <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-200">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-4xl font-bold mb-6">{user.name}</h1>
            
            <div className="bg-sage rounded-3xl px-8 py-6 inline-block mb-4 max-w-2xl">
              <p className="text-xl text-gray-800">{user.address}</p>
            </div>
            
            <div className="mb-8">
              <button className="px-8 py-3 bg-sage rounded-full hover:bg-sage-dark transition-all">
                change address
              </button>
            </div>
          </div>

          {/* My Purchases */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">My Purchases</h2>
            <div className="space-y-4">
              {purchases.map((purchase) => (
                <div key={purchase.id} className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm">
                  <img
                    src={purchase.image}
                    alt={purchase.title}
                    className="w-20 h-28 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{purchase.title}</h3>
                    <p className="text-gray-600">$ {purchase.price} USD</p>
                  </div>
                  <div className="text-4xl font-bold text-gray-300">
                    {purchase.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="text-center">
            <button
              onClick={handleLogout}
              className="text-red-500 text-xl font-semibold hover:text-red-700 transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

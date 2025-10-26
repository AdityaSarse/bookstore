import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate registration
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-sage flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <h1 className="text-5xl font-bold text-center mb-12">Register</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field text-2xl"
            required
          />

          <input
            type="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field text-2xl"
            required
          />

          <input
            type="tel"
            placeholder="Mo.No"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="input-field text-2xl"
            required
          />

          <input
            type="text"
            placeholder="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="input-field text-2xl"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="input-field text-2xl"
            required
          />

          <button type="submit" className="w-full bg-green-400 hover:bg-green-500 text-black text-2xl font-semibold py-4 rounded-full transition-all">
            Submit
          </button>

          <p className="text-center text-lg">
            Already have a account ?{' '}
            <Link to="/login" className="underline font-semibold">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

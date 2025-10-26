import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate login
    navigate('/profile')
  }

  return (
    <div className="min-h-screen bg-sage flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-5xl font-bold text-center mb-12">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
            create account <strong>or</strong>{' '}
            <Link to="/register" className="underline font-semibold">
              register
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

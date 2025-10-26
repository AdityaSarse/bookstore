import { useState } from 'react'
import { Mail, Phone, MapPin, ChevronDown } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for contacting us! We will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const faqs = [
    {
      question: "How can I place an order for books on your website?",
      answer: "You can easily place an order by browsing our collection, adding books to your cart, and proceeding to checkout."
    },
    {
      question: "How long does it take to receive my order?",
      answer: "Standard shipping takes 5-7 business days. Express shipping options are available for faster delivery."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location."
    },
    {
      question: "Are digital books available without any physical?",
      answer: "Currently, we focus on physical books. Digital versions may be available for select titles."
    },
    {
      question: "Do you have a catalog program for frequent customers?",
      answer: "Yes! Sign up for our loyalty program to earn points on every purchase and receive exclusive offers."
    },
    {
      question: "How can I contact customer support for assistance?",
      answer: "You can reach us via email at hello@readster.com, call us at +123 456 777, or use the contact form above."
    }
  ]

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      {/* Get in Touch Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-4">
              <span className="px-4 py-2 border border-gray-400 rounded-full text-sm">Contact us</span>
            </div>
            <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
            <p className="text-gray-600 mb-12 max-w-2xl">
              Contact us to discover your thoughts, questions, or concerns, where we'll connect you
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-6 py-4 border-b-2 border-gray-300 focus:border-black outline-none transition-colors bg-transparent"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="px-6 py-4 border-b-2 border-gray-300 focus:border-black outline-none transition-colors bg-transparent"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="px-6 py-4 border-b-2 border-gray-300 focus:border-black outline-none transition-colors bg-transparent"
                  />
                </div>

                <div>
                  <textarea
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-6 py-4 border-b-2 border-gray-300 focus:border-black outline-none transition-colors bg-transparent resize-none"
                    required
                  />
                </div>

                <button type="submit" className="btn-primary px-12 py-4">
                  Submit
                </button>
              </form>

              {/* Customer Support */}
              <div>
                <div className="mb-8">
                  <span className="px-4 py-2 border border-gray-400 rounded-full text-sm">Contact us</span>
                </div>
                <h2 className="text-3xl font-bold mb-8">Customer Support</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">hello@readster.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">+123 456 777</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Locations */}
      <section className="py-16 bg-sage">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12">Our Stores Location</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-cream p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">New York</h3>
              <p className="text-gray-700 mb-2">12345 Elmwood Avenue, Westfield, Connecticut 06901</p>
              <p className="text-gray-700 mb-2">contact: (123) 456-7890</p>
              <p className="text-gray-700">email: newyork@readster.com</p>
            </div>

            <div className="bg-cream p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Philadelphia</h3>
              <p className="text-gray-700 mb-2">4789 Cherry Lane, Philadelphia, Pennsylvania</p>
              <p className="text-gray-700 mb-2">contact: (234) 567-8901</p>
              <p className="text-gray-700">email: philly@readster.com</p>
            </div>

            <div className="bg-cream p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">San Diego</h3>
              <p className="text-gray-700 mb-2">5678 Ocean Drive, San Diego, California</p>
              <p className="text-gray-700 mb-2">contact: (345) 678-9012</p>
              <p className="text-gray-700">email: sandiego@readster.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <span className="px-4 py-2 border border-gray-400 rounded-full text-sm">FAQ</span>
            </div>
            <h2 className="text-4xl font-bold mb-12">Frequently Asked Questions</h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200">
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="w-full py-6 flex items-center justify-between text-left hover:text-gray-600 transition-colors"
                  >
                    <span className="text-lg font-semibold pr-4">{faq.question}</span>
                    <ChevronDown 
                      className={`w-6 h-6 flex-shrink-0 transition-transform ${
                        expandedFAQ === index ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  {expandedFAQ === index && (
                    <div className="pb-6 text-gray-700">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

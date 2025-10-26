import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const ALL_BOOKS = [
  {
    id: 1,
    title: 'A Million To One',
    author: 'Tony Faggioli',
    price: 6.99,
    category: 'novel',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/b3746e48132849e4bb6f58e35b2f43b4.png',
  },
  {
    id: 2,
    title: 'Tales Under The Purple Sky',
    author: 'Author Name',
    price: 6.99,
    category: 'novel',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/eefa20ea3d55460db96d38220e475b7f.jpg',
  },
  {
    id: 3,
    title: 'The Garden Of Words',
    author: 'Makoto Shinkai',
    price: 6.99,
    category: 'novel',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/21003af3e5dc45359021b266075b44b4.png',
  },
  {
    id: 4,
    title: 'Monster',
    author: 'Naoki Urasawa',
    price: 6.99,
    category: 'novel',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/e254fdff26cb4581861da7ebef1777a9.jpg',
  },
  {
    id: 5,
    title: '13 Days',
    author: 'Robert Kennedy',
    price: 6.99,
    category: 'biography',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/eb337ce13aa0425aa4f0e7f248c7cd15.png',
  },
  {
    id: 6,
    title: 'The Apothecary Diaries',
    author: 'Author Name',
    price: 6.99,
    category: 'biography',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/a8d0c4c227f7458883856c1a400e3544.png',
  },
  {
    id: 7,
    title: 'The Story of A Lonely Boy',
    author: 'Author Name',
    price: 6.99,
    category: 'self-help',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/f83248273035471cb98ef76aa3cdbaab.png',
  },
  {
    id: 8,
    title: 'Friedrich Nietzsche',
    author: 'Author Name',
    price: 6.99,
    category: 'biography',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/c30922eb83644dbcbc286fff63ff16f4.png',
  },
  {
    id: 9,
    title: 'The Dragon Princess',
    author: 'Author Name',
    price: 6.99,
    category: 'novel',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/eb337ce13aa0425aa4f0e7f248c7cd15.png',
  },
  {
    id: 10,
    title: 'The Dance Of Destiny',
    author: 'Author Name',
    price: 6.99,
    category: 'novel',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/a8d0c4c227f7458883856c1a400e3544.png',
  },
  {
    id: 11,
    title: 'The Goldfinch',
    author: 'Donna Tartt',
    price: 6.99,
    category: 'novel',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/f83248273035471cb98ef76aa3cdbaab.png',
  },
  {
    id: 12,
    title: 'When The Doves Disappeared',
    author: 'Sofi Oksanen',
    price: 6.99,
    category: 'self-help',
    image: 'https://public.youware.com/users-website-assets/prod/a567e90e-feee-41fc-8a0b-96f367efad88/c30922eb83644dbcbc286fff63ff16f4.png',
  },
]

const CATEGORY_TITLES: { [key: string]: string } = {
  'novel': 'NOVELS',
  'self-help': 'SELF-HELP',
  'biography': 'BIOGRAPHY'
}

export default function CategoryPage() {
  const navigate = useNavigate()
  const { category } = useParams()
  
  const filteredBooks = ALL_BOOKS.filter(book => book.category === category)
  const categoryTitle = CATEGORY_TITLES[category || ''] || 'BOOKS'

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <div className="bg-sage py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">{categoryTitle}</h1>
          <p className="text-gray-700">
            Explore different collection and discover new perspectives, knowledge, and inspiration.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {filteredBooks.map((book) => (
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
            Next <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <Footer />
    </div>
  )
}

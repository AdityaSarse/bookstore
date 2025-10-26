import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-4">
              <span className="px-4 py-2 border border-gray-400 rounded-full text-sm">Welcome</span>
            </div>
            <h1 className="text-5xl font-bold mb-8">About us</h1>
            <p className="text-gray-700 max-w-3xl mb-12">
              At Readster, we aim to cultivate a passion for books—a literary sanctuary where curiosity intersects with community. We believe that each book presents an opportunity to ignite, challenge, and enrich the mind.
            </p>
          </div>
        </div>
      </section>

      {/* Welcome Section with Images */}
      <section className="py-16 bg-sage">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="aspect-[4/3] bg-gray-200 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-sage-light to-sage"></div>
              </div>
              <div className="aspect-[4/3] bg-gray-200 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-sage to-sage-dark"></div>
              </div>
            </div>

            <div className="mb-4">
              <span className="px-4 py-2 bg-white border border-gray-400 rounded-full text-sm">Welcome</span>
            </div>
            <p className="text-gray-800 text-lg leading-relaxed max-w-4xl">
              Welcome to Readster: your ultimate destination for all things literary! A Readster, we are passionate about books and community. Our mission is to create a welcoming space where readers can explore, discover, and engage with the written word.
            </p>
            <p className="text-gray-800 text-lg leading-relaxed max-w-4xl mt-6">
              From classic literature to contemporary bestsellers, we curate a diverse collection that caters to every taste. Whether you're on the hunt for gripping mysteries, insightful non-fiction, or delightful children's stories, our knowledgeable staff is here to help you find your next great read. Join us for book signings, author talks, and community events that celebrate the joy of reading. At Readster, we believe that every book has the power to transport, inspire, and transform. Come visit us and discover your next literary adventure!
            </p>
          </div>
        </div>
      </section>

      {/* Work With Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] bg-gray-200 rounded-2xl overflow-hidden order-2 md:order-1">
                <div className="w-full h-full bg-gradient-to-br from-cream to-sage-light"></div>
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-4xl font-bold mb-6">Work With Us</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Are you passionate about books and community? Join our team at Readster! We are always looking for dedicated individuals who share our love for literature.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Whether you're seeking a part-time position or a full-time career, we offer exciting opportunities in various roles—from booksellers to event coordinators. At Readster, we value creativity, teamwork, and a genuine enthusiasm for connecting readers with stories.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  If you're ready to make a meaningful impact in the literary community, we want to hear from you! Send your resume and a brief cover letter to: <a href="mailto:careers@readster.com" className="text-blue-600 underline">careers@readster.com</a>. We can't wait to meet fellow book lovers who are eager to be a part of our mission!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publishing Divisions */}
      <section className="py-16 bg-sage">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Publishing Divisions</h2>
                <p className="text-gray-800 leading-relaxed mb-6">
                  At Readster, we proudly support authors through our diverse publishing divisions, each dedicated to bringing exceptional stories to life.
                </p>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">non-fiction publishing</h3>
                    <p className="text-gray-700">Educational and thought-provoking works</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">academic & educational</h3>
                    <p className="text-gray-700">Scholarly works and textbooks</p>
                  </div>
                </div>
              </div>
              <div className="aspect-[4/3] bg-gray-200 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-sage to-cream"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publish With Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-8">Publish With Us</h2>
            <p className="text-gray-700 leading-relaxed mb-8 max-w-3xl">
              If you have a manuscript ready to share with the world, we want to hear from you! At Readster Publishing, we are committed to nurturing talent and bringing fresh voices to the literary landscape.
            </p>
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              {['creative writing/fiction', 'submit my manuscript', 'rights', 'contact info'].map((item, index) => (
                <div key={index} className="bg-sage p-6 rounded-xl text-center">
                  <p className="font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-4">
              <span className="px-4 py-2 border border-gray-400 rounded-full text-sm">Our Team</span>
            </div>
            <h2 className="text-4xl font-bold mb-12">Our Team</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((member) => (
                <div key={member} className="text-center">
                  <div className="aspect-square bg-gray-300 rounded-2xl mb-4 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-sage-light to-sage"></div>
                  </div>
                  <h3 className="font-bold text-lg">Team Member</h3>
                  <p className="text-gray-600">Position</p>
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

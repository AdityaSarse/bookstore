import { Twitter, Github, Linkedin, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-start gap-8 mb-12">
          <img 
            src="/readify-logo.png" 
            alt="READIFY" 
            className="h-12 brightness-0 invert"
          />
          <p className="text-xl max-w-md">
            Start Your Empowering Reading Adventure
          </p>
          <button className="px-8 py-3 border-2 border-white rounded-full hover:bg-white hover:text-black transition-all">
            Contact us
          </button>
        </div>

        <div className="flex justify-end gap-6">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border-2 border-white rounded-full hover:bg-white hover:text-black transition-all"
          >
            <Twitter className="w-6 h-6" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border-2 border-white rounded-full hover:bg-white hover:text-black transition-all"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border-2 border-white rounded-full hover:bg-white hover:text-black transition-all"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border-2 border-white rounded-full hover:bg-white hover:text-black transition-all"
          >
            <Instagram className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  )
}

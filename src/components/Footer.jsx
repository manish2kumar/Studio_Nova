import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 mt-0">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        {/* Logo + Tagline */}
        <div>
          <h3 className="text-xl font-bold">Studio Nova</h3>
          <p className="text-gray-400 mt-2">Architecture • Interiors • Design</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold">Quick Links</h3>
          <ul className="mt-2 space-y-2 text-gray-400">
            <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
            <li><a href="/projects" className="hover:text-white transition-colors">Projects</a></li>
            <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Address */}
        <div>
          <h3 className="text-lg font-bold">Address</h3>
          <p className="mt-2 text-gray-400 text-sm leading-relaxed">
            123 Innovation Street, Design District, <br />
            near Central Plaza, <br />
            Jaipur, Rajasthan 302001
          </p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-bold">Follow Us</h3>
          <div className="flex space-x-4 mt-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-pink-500 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-blue-400 transition-colors"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-500 mt-8 border-t border-gray-800 pt-6">
        © 2025 Studio Nova. Designed & Developed by Manish Kumar.
      </p>
    </footer>
  );
}

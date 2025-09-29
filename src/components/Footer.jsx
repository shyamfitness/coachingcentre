import { Link } from 'react-router-dom';
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaFacebook, FaInstagram } from 'react-icons/fa';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/admission', label: 'Admission' },
  { to: '/scholarship', label: 'Scholarship' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div>
          <h3 className="font-bold text-xl mb-4 text-accent-200">Contact Us</h3>
          <div className="flex items-center gap-2 mb-3 hover:text-accent-200 transition-colors">
            <FaPhoneAlt className="text-accent-300" /> 
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>
          <div className="flex items-center gap-2 mb-3 hover:text-accent-200 transition-colors">
            <FaEnvelope className="text-accent-300" /> 
            <a href="mailto:info@shyamcoaching.com">info@shyamcoaching.com</a>
          </div>
          <div className="flex items-center gap-2 hover:text-accent-200 transition-colors">
            <FaWhatsapp className="text-accent-300" /> 
            <a href="https://wa.me/919876543210">WhatsApp: +91 98765 43210</a>
          </div>
        </div>
        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-xl mb-4 text-accent-200">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map(link => (
              <li key={link.to}>
                <Link 
                  to={link.to} 
                  className="hover:text-accent-200 transition-colors flex items-center gap-2"
                >
                  <span className="text-accent-300">›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Social Media */}
        <div>
          <h3 className="font-bold text-xl mb-4 text-accent-200">Follow Us</h3>
          <div className="flex gap-6 text-3xl">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-accent-300 hover:text-accent-200 transition-colors"
            >
              <FaFacebook />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-accent-300 hover:text-accent-200 transition-colors"
            >
              <FaInstagram />
            </a>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-accent-300 hover:text-accent-200 transition-colors"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
      <div className="text-center py-4 text-sm bg-primary-950 text-gray-300">
        © {new Date().getFullYear()} Shyam Coaching Centre. All rights reserved.
      </div>
    </footer>
  );
} 
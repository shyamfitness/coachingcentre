import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_NUMBER = '919876543210'; // Replace with real number
const MESSAGE = encodeURIComponent('Hello! I am interested in Shyam Coaching Centre.');

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg flex items-center justify-center transition-colors duration-200"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={32} />
    </a>
  );
} 
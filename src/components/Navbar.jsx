import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/admission', label: 'Admission' },
  { to: '/scholarship', label: 'Scholarship Test' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <div className="hidden md:flex gap-6">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative px-3 py-2 font-medium font-inter rounded-lg transition-all duration-200
                hover:bg-primary/10 hover:text-primary-700 hover:shadow-sm
                focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                ${isActive 
                  ? 'text-primary-700 font-bold bg-primary-50/50 shadow-sm after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-6 after:h-1 after:bg-primary after:rounded-full' 
                  : 'text-gray-700'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <button
          className="md:hidden text-2xl text-primary focus:outline-none hover:text-primary-700 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 shadow-lg px-6 pb-6 pt-2 flex flex-col gap-2 animate-fade-in-down border-t border-primary-100">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 font-medium font-inter rounded-lg transition-all duration-200
                hover:bg-primary/10 hover:text-primary-700 hover:shadow-sm
                focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                ${isActive ? 'text-primary-700 font-bold bg-primary-50/50 shadow-sm' : 'text-gray-700'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
} 
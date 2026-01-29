
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar: React.FC = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'MENU', path: '/menu' },
    { name: 'ABOUT', path: '/about' },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0">
            <Link to="/" className="text-3xl font-bold tracking-widest text-[#0C1B33] serif">AURA</Link>
          </div>

          <div className="hidden md:flex space-x-12 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs font-semibold tracking-widest hover:text-[#C5A059] transition-colors ${location.pathname === link.path ? 'text-[#C5A059]' : 'text-[#4A4A4A]'
                  }`}
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <div className="flex items-center space-x-6">
                <span className="text-xs text-[#4A4A4A]">HELLO, {(user.user_metadata?.full_name || user.email)?.toUpperCase()}</span>
                <button
                  onClick={() => signOut()}
                  className="px-6 py-2 border border-[#0C1B33] text-xs font-bold tracking-widest hover:bg-[#0C1B33] hover:text-white transition-all"
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-8 py-2.5 border border-[#0C1B33] text-xs font-bold tracking-widest hover:bg-[#0C1B33] hover:text-white transition-all uppercase"
              >
                Login / Register
              </Link>
            )}
          </div>

          <div className="md:hidden">
            {/* Mobile menu could go here, keeping it simple for now */}
            <Link to="/menu" className="text-xs font-bold">MENU</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

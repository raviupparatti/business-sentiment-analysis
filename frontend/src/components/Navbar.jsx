import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, Info, Phone, LifeBuoy, MessageSquare } from 'lucide-react';

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-1 px-3 py-2 rounded-md font-medium transition-all duration-200 
      ${isActive ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-[#cbd5e1] hover:text-white hover:border-b-2 hover:border-cyan-500'}`
    }
  >
    {children}
  </NavLink>
);

export default function Navbar() {
  return (
    <header className="w-full bg-[#05070d] border-b border-[#1e293b]/60 shadow-lg sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#0b1220] to-[#071427] p-2 rounded-md shadow-lg">
            <span className="text-cyan-400 font-bold">Sentiment Analyzer</span>
          </div>
          <div>
            <div className="text-cyan-400 font-semibold tracking-wide">
               &nbsp;&nbsp; <span className="text-white font-bold"></span>
            </div>
            <div className="text-sm text-[#94a3b8]"></div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-4">
          <NavItem to="/home"><Home size={16} /> Home</NavItem>
          <NavItem to="/about"><Info size={16} /> About</NavItem>
          <NavItem to="/contact"><Phone size={16} /> Contact</NavItem>
          <NavItem to="/support"><LifeBuoy size={16} /> Support</NavItem>
          <NavItem to="/feedback"><MessageSquare size={16} /> Feedback</NavItem>

          {/* Glowing Gradient Button */}
          <Link
            to="/analyzer"
            className="ml-5 relative px-5 py-2 font-semibold rounded-md text-white 
                       bg-gradient-to-r from-blue-500 to-cyan-400 
                       shadow-[0_0_15px_rgba(6,182,212,0.5)] 
                       hover:shadow-[0_0_25px_rgba(6,182,212,0.8)] 
                       transition-all duration-300 ease-in-out 
                       hover:scale-105"
          >
            Start Analysis
          </Link>
        </nav>
      </div>
    </header>
  );
}

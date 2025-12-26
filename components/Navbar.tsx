
import React from 'react';
import { Search, ShoppingCart, Menu } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">IT</div>
          <span className={`text-xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>IT Ghor</span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden lg:flex items-center gap-8 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`}>
          <a href="#" className="hover:text-primary transition-colors">ALL COURSES</a>
          <a href="#" className="hover:text-primary transition-colors">FREE COURSES</a>
          <a href="#" className="hover:text-primary transition-colors">RESOURCE</a>
          <a href="#" className="hover:text-primary transition-colors">ABOUT US</a>
          <a href="#" className="hover:text-primary transition-colors">SUCCESS STORY</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className={`${scrolled ? 'text-gray-700' : 'text-white'} hover:text-primary`}><Search className="w-5 h-5" /></button>
          <button className={`${scrolled ? 'text-gray-700' : 'text-white'} hover:text-primary relative`}>
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button className="bg-primary text-white px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all">
            Login
          </button>
          <button className="lg:hidden text-white"><Menu className="w-6 h-6" /></button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

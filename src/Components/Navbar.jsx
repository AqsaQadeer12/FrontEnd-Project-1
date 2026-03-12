import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="text-gray-600 body-font w-full sticky top-0 z-50">
      {/* Promo Bar */}
      <div className='bg-fuchsia-600 text-white p-2 text-center text-sm sm:text-base'>
        <h2>Free shipping on orders over $100 | Use code LUXE20 for 20% off</h2>
      </div>

      <div className="flex flex-wrap items-center justify-between p-5 max-w-7xl mx-auto bg-white">
        {/* Logo */}
        <Link to="/" className="flex title-font font-medium items-center text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-white p-2 bg-fuchsia-600 rounded-full" viewBox="0 0 24 24">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 7h13l-1.5-7M7 13h10M10 21a1 1 0 11-2 0 1 1 0 012 0zm10 0a1 1 0 11-2 0 1 1 0 012 0z"></path>
          </svg>
          <span className="ml-3 text-2xl font-bold sticky top-0 z-40">SHOPPY</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex flex-wrap items-center text-base justify-center cursor-pointer space-x-5 font-semibold">
          <Link to="/" className="hover:text-fuchsia-600 hover:underline">Shop</Link>
          <Link to="/categories" className="hover:text-fuchsia-600 hover:underline">Categories</Link>
          <Link to="/new-arrivals" className="hover:text-fuchsia-600 hover:underline">New Arrivals</Link>
          <Link to="/contact" className="hover:text-fuchsia-600 hover:underline">Contact</Link>
          <Link to="/about" className="hover:text-fuchsia-600 hover:underline">About</Link>
        </nav>

        {/* Icons & Mobile Hamburger */}
        <div className="flex items-center space-x-3">
          {/* Search */}
          <button type="button" id="search-toggle" className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 cursor-pointer" aria-label="Search">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Theme Toggle */}
          <button type="button" id="theme-toggle" className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 cursor-pointer" aria-label="Toggle dark mode">
            {/* Light mode icon */}
            <svg className="h-5 w-5 dark:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            {/* Dark mode icon */}
            <svg className="hidden h-5 w-5 dark:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>

          {/* Account */}
          <Link href="/account" className="hidden sm:block rounded-lg p-2 text-gray-600 hover:bg-gray-100" aria-label="Account">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100" aria-label="Cart">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-fuchsia-600 text-xs font-bold text-white">3</span>
          </Link>

          {/* Mobile Hamburger */}
          <button className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav className="md:hidden bg-white shadow-md">
          <div className="flex flex-col items-center space-y-2 py-4 text-gray-700 font-semibold">
            <Link to="/" className="hover:text-fuchsia-600 hover:underline" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link to="/categories" className="hover:text-fuchsia-600 hover:underline" onClick={() => setIsMobileMenuOpen(false)}>Categories</Link>
            <Link to="/new-arrivals" className="hover:text-fuchsia-600 hover:underline" onClick={() => setIsMobileMenuOpen(false)}>New Arrivals</Link>
            <Link to="/contact" className="hover:text-fuchsia-600 hover:underline" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <Link to="/about" className="hover:text-fuchsia-600 hover:underline" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
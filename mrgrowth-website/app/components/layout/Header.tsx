"use client";

import { useState } from 'react';
import Link from 'next/link';
import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const MenuIcon = () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
    </svg>
);

const CloseIcon = () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const Header = () => {
  const { navigation } = BMR_GROWTH_DATA;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold text-dark-navy" onClick={() => isMenuOpen && toggleMenu()}>
            BMRGrowth
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:space-x-8">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href} className="text-base font-medium text-gray hover:text-primary-blue">
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button href="/book-call">
            Book a Call
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-dark-navy" aria-label="Toggle menu">
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-lg md:hidden">
            <nav className="flex flex-col space-y-1 px-4 pt-2 pb-4">
                {navigation.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="rounded-md px-3 py-2 text-base font-medium text-gray hover:bg-light-gray hover:text-primary-blue"
                        onClick={toggleMenu}
                    >
                    {item.name}
                    </Link>
                ))}
                <div className="pt-4">
                    <Button href="/book-call" className="w-full" onClick={toggleMenu}>
                        Book a Call
                    </Button>
                </div>
            </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
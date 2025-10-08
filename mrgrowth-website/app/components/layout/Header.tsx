import Link from 'next/link';
import { BMR_GROWTH_DATA } from '@/lib/constants';

const Header = () => {
  const { navigation } = BMR_GROWTH_DATA;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold text-dark-navy">
            BMRGrowth
          </Link>
        </div>
        <nav className="hidden md:flex md:space-x-8">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href} className="text-base font-medium text-gray hover:text-primary-blue">
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Link href="/book-call" className="rounded-md bg-primary-blue px-4 py-2 text-base font-medium text-white hover:bg-light-blue">
            Book a Call
          </Link>
        </div>
        <div className="md:hidden">
          {/* Mobile menu button will go here */}
          <button className="text-dark-navy">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
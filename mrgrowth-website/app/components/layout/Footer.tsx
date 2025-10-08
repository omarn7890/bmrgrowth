import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-dark-navy text-white">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold">BMRGrowth</h2>
            <p className="mt-2 text-gray">
              Building brands that dominate markets.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/services" className="hover:text-light-blue">Brand Strategy</Link></li>
              <li><Link href="/services" className="hover:text-light-blue">Web Development</Link></li>
              <li><Link href="/services" className="hover:text-light-blue">Ad Campaigns</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="hover:text-light-blue">About Us</Link></li>
              <li><Link href="/how-it-works" className="hover:text-light-blue">How It Works</Link></li>
              <li><Link href="/contact" className="hover:text-light-blue">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Connect</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-light-blue">LinkedIn</a></li>
              <li><a href="#" className="hover:text-light-blue">Twitter</a></li>
              <li><a href="#" className="hover:text-light-blue">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} BMRGrowth. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
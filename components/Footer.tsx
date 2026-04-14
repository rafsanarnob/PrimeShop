'use client';

import Link from 'next/link';

const Footer = () => {
  const footerLinks = {
    'Quick Links': [
      { name: 'About Us', href: '/about' },
      { name: 'Contact', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' }
    ],
    'Categories': [
      { name: 'Smartphones', href: '/shop?category=smartphones' },
      { name: 'Laptops', href: '/shop?category=laptops' },
      { name: 'Headphones', href: '/shop?category=headphones' },
      { name: 'Accessories', href: '/shop?category=accessories' }
    ],
    'Support': [
      { name: 'Help Center', href: '/help' },
      { name: 'Shipping Info', href: '/shipping' },
      { name: 'Returns', href: '/returns' },
      { name: 'Warranty', href: '/warranty' }
    ]
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <i className="ri-shopping-bag-line text-white text-lg"></i>
              </div>
              <span className="text-xl font-bold">Prime Shop</span>
            </div>
            <p className="text-slate-300 text-sm mb-4">
              Your trusted destination for premium electronics. Quality products, fast delivery, and exceptional customer service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-300 hover:text-white cursor-pointer">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="#" className="text-slate-300 hover:text-white cursor-pointer">
                <i className="ri-twitter-fill text-xl"></i>
              </a>
              <a href="#" className="text-slate-300 hover:text-white cursor-pointer">
                <i className="ri-instagram-fill text-xl"></i>
              </a>
              <a href="#" className="text-slate-300 hover:text-white cursor-pointer">
                <i className="ri-youtube-fill text-xl"></i>
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-lg font-semibold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-white text-sm transition-colors cursor-pointer"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-300 text-sm">
              © 2024 Prime Shop. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <div className="flex items-center space-x-2">
                <i className="ri-shield-check-line text-green-500"></i>
                <span className="text-slate-300 text-sm">Secure Shopping</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-truck-line text-blue-500"></i>
                <span className="text-slate-300 text-sm">Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-customer-service-line text-purple-500"></i>
                <span className="text-slate-300 text-sm">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
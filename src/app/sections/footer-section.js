import Link from 'next/link';
import React from 'react';

const FooterSection = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div>
          <h2 className="text-xl font-bold mb-4">MyStore</h2>
          <p className="text-gray-400">
            Your go-to destination for stylish, affordable fashion and unique finds.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul>
            <li className="mb-2"><Link href="/shop">Shop</Link></li>
            <li className="mb-2"><Link href="/categories">Categories</Link></li>
            <li className="mb-2"><Link href="/blog">Blog</Link></li>
            <li className="mb-2"><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
          <ul>
            <li className="mb-2"><Link href="/faq">FAQ</Link></li>
            <li className="mb-2"><Link href="/shipping">Shipping</Link></li>
            <li className="mb-2"><Link href="/returns">Returns</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Connect & Subscribe</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">TikTok</a>
            <a href="#" className="hover:text-white">Twitter</a>
          </div>
          <form className="flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="px-3 py-2 rounded text-gray-900 w-full"
            />
            <button 
              type="submit" 
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 text-white"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        &copy; {new Date().getFullYear()} MyStore. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;
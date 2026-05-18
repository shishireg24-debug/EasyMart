import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

function TiktokIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.23-.9 4.49-2.58 6.02-1.91 1.73-4.32 2.37-6.84 2.21-2.92-.19-5.63-2.02-6.54-4.81-.35-1.11-.47-2.31-.47-3.45.01-2.61 1.63-5.28 4.22-6.19 1.12-.39 2.36-.57 3.53-.41.01 1.34 0 2.68 0 4.02-1.22-.05-2.5.33-3.23 1.32-.88 1.19-.88 2.94.13 4.02 1.15 1.23 2.92 1.37 4.26.47 1.2-.82 1.38-2.48 1.38-3.83-.02-5.41-.01-10.82-.01-16.22z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                <span className="font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold">EasyMart</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your premium destination for the latest in sneakers, fashion, and technology. Style meets substance at EasyMart.
            </p>
            <div className="flex space-x-4 items-center">
              <a href="https://www.facebook.com/share/1B6DV7j95z/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="https://www.tiktok.com/@shishir.lifestyle03?_r=1&_t=ZS-95tHkT3shtt" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><TiktokIcon className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/category/Sneakers" className="text-gray-400 hover:text-white transition-colors text-sm">Sneakers</Link></li>
              <li><Link to="/category/Electronics" className="text-gray-400 hover:text-white transition-colors text-sm">Electronics</Link></li>
              <li><Link to="/category/Fashion" className="text-gray-400 hover:text-white transition-colors text-sm">Fashion</Link></li>
              <li><Link to="/cart" className="text-gray-400 hover:text-white transition-colors text-sm">My Cart</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Customer Service</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Shipping Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Returns & Exchanges</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms & Conditions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm leading-tight">Bogra Dattabari Jamil Shopping Center Floor No. 2 Shop No. 51 Zahid Electronic</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-600 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+8801782070669</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-600 flex-shrink-0" />
                <span className="text-gray-400 text-sm">shishireg23@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center bg-transparent">
          <p className="text-gray-500 text-xs mb-4 md:mb-0">
            © 2026 EasyMart E-commerce. All rights reserved.
          </p>
          <div className="flex space-x-5 items-center">
            {/* bKash Icon SVG */}
            <div className="group cursor-pointer opacity-70 hover:opacity-100 transition-all">
              <svg width="60" height="24" viewBox="0 0 60 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="grayscale group-hover:grayscale-0 transition-all duration-300">
                {/* Simplified bKash bird shape */}
                <path d="M14.5 3L8 10.5L12 11.5L9.5 17L14 13L17.5 15.5L14.5 3Z" fill="#E2136E" />
                <path d="M14.5 3L22 4.5L17.5 15.5L14.5 3Z" fill="#B10A5A" />
                <path d="M17.5 15.5L22 4.5L26 8.5L21 11L17.5 15.5Z" fill="#E2136E" />
                <text x="26" y="16" fontFamily="Arial, Helvetica, sans-serif" fontSize="14" fontWeight="600" fill="#E2136E">bKash</text>
              </svg>
            </div>

            {/* Mastercard */}
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5 opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" />
            
            {/* Nagad Icon SVG */}
            <div className="group cursor-pointer opacity-70 hover:opacity-100 transition-all">
              <svg width="70" height="24" viewBox="0 0 70 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="grayscale group-hover:grayscale-0 transition-all duration-300">
                {/* Simplified Nagad flame shape */}
                <path d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12" stroke="#ED1C24" strokeWidth="3" strokeLinecap="round" />
                <path d="M10 6C6.686 6 4 8.686 4 12C4 15.314 6.686 18 10 18C13.314 18 16 15.314 16 12" stroke="#F37021" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M12 2C15 6 15 8 12 12C9 16 22 20 22 12" fill="#F37021" />
                <text x="28" y="17" fontFamily="Arial, Helvetica, sans-serif" fontSize="16" fontWeight="bold" fill="#ED1C24">নগদ</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

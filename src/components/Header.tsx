import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingCart, Star, Truck, Shield, Zap, Store } from 'lucide-react';

interface HeaderProps {
  cartCount?: number;
  wishlistCount?: number;
  showPromoBar?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  cartCount = 0, 
  wishlistCount = 0, 
  showPromoBar = true 
}) => {
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Store className="w-8 h-8 text-emerald-600" />
            <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-emerald-600 transition-colors">
              ShopifyPro
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
              Home
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
              Products
            </Link>
            <button 
              onClick={() => navigate('/products')} 
              className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
            >
              Collections
            </button>
            <a href="#reviews" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
              Reviews
            </a>
            <a href="#contact" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
              Contact
            </a>
          </nav>
          
          <div className="flex items-center gap-4">
            <button className="text-gray-700 hover:text-emerald-600 transition-colors relative hidden md:block">
              <Search className="w-5 h-5" />
            </button>
            
            <button className="text-gray-700 hover:text-emerald-600 transition-colors relative">
              <User className="w-5 h-5" />
            </button>
            
            <button className="text-gray-700 hover:text-emerald-600 transition-colors relative">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            
            <Link to="/cart" className="text-gray-700 hover:text-emerald-600 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Get Started
            </button>
          </div>
        </div>
      </div>
      
      {showPromoBar && (
        <div className="bg-emerald-50 border-t border-emerald-100">
          <div className="max-w-7xl mx-auto px-6 py-2">
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-emerald-700">
                <Truck className="w-4 h-4" />
                <span>Free Shipping Over $50</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700">
                <Shield className="w-4 h-4" />
                <span>Secure Checkout</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700">
                <Star className="w-4 h-4" />
                <span>Verified Reviews</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

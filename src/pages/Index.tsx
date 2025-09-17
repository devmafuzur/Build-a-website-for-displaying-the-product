import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Users, Award } from 'lucide-react';
import Header from '@/components/Header';

const Index: React.FC = () => {
  const featuredProducts = [
    {
      id: '1',
      name: 'Premium Wireless Headphones',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      rating: 4.8
    },
    {
      id: '2',
      name: 'Smart Fitness Tracker',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
      rating: 4.7
    },
    {
      id: '3',
      name: 'Leather Messenger Bag',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      rating: 4.9
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartCount={2} wishlistCount={3} />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Discover Premium Products with 
                <span className="text-emerald-200">Verified Reviews</span>
              </h1>
              <p className="text-xl mb-8 text-emerald-100 leading-relaxed">
                Shop with confidence from our curated collection of high-quality products, 
                backed by authentic customer reviews and ratings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/products" 
                  className="bg-white text-emerald-700 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Browse Products
                </Link>
                <Link 
                  to="/products" 
                  className="border-2 border-white hover:bg-white hover:text-emerald-700 font-bold py-4 px-8 rounded-xl transition-colors flex items-center justify-center"
                >
                  View Collections
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop" 
                  alt="Shopping Experience" 
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex">
                      {[1,2,3,4,5].map(star => (
                        <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="font-bold">4.9/5</span>
                  </div>
                  <p className="text-sm text-gray-600">1000+ verified reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">50,000+</div>
                <p className="text-gray-600">Happy Customers</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <Star className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">4.9/5</div>
                <p className="text-gray-600">Average Rating</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <Award className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">Premium</div>
                <p className="text-gray-600">Quality Products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg">Discover our most popular and highly-rated products</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex">
                      {[1,2,3,4,5].map(star => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${
                            star <= Math.floor(product.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm">({product.rating})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-emerald-600">${product.price}</span>
                    <Link 
                      to={`/products/${product.id}`}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/products" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors inline-flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Shopping?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Join thousands of satisfied customers who trust us for their shopping needs
          </p>
          <Link 
            to="/products" 
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-colors inline-flex items-center gap-2 shadow-lg"
          >
            <ShoppingBag className="w-5 h-5" />
            Explore Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;

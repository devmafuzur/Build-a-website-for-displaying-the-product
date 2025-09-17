import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Share2, ArrowLeft, Plus, Minus, Camera, ChevronLeft, ChevronRight, Truck, Shield } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Header from '@/components/Header';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  features: string[];
  variants: {
    sizes: string[];
    colors: { name: string; value: string; }[];
  };
  reviews: {
    average: number;
    count: number;
    breakdown: { [key: number]: number };
    items: {
      id: string;
      author: string;
      rating: number;
      date: string;
      title: string;
      content: string;
      verified: boolean;
      helpful: number;
      images?: string[];
    }[];
  };
  relatedProducts: {
    id: string;
    name: string;
    price: number;
    image: string;
    rating: number;
  }[];
  inStock: boolean;
  stockCount: number;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);
  const [reviewFormData, setReviewFormData] = useState({
    rating: 0,
    title: '',
    content: '',
    images: [] as File[]
  });
  const [reviewFilter, setReviewFilter] = useState<number | null>(null);
  const [reviewSort, setReviewSort] = useState<'newest' | 'oldest' | 'helpful'>('newest');

  useEffect(() => {
    // Mock product data - in real implementation, this would fetch from API
    const mockProduct: Product = {
      id: id || '1',
      name: 'Premium Wireless Headphones',
      price: 299.99,
      originalPrice: 399.99,
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600&h=600&fit=crop'
      ],
      description: 'Experience premium sound quality with our latest wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort for all-day wear.',
      features: [
        'Active Noise Cancellation',
        '30-hour battery life',
        'Premium comfort padding',
        'Bluetooth 5.0 connectivity',
        'Fast charging (5 min = 3 hours playback)',
        'Voice assistant compatible'
      ],
      variants: {
        sizes: ['One Size'],
        colors: [
          { name: 'Midnight Black', value: '#1a1a1a' },
          { name: 'Pearl White', value: '#f8f9fa' },
          { name: 'Rose Gold', value: '#e8b4b8' }
        ]
      },
      reviews: {
        average: 4.6,
        count: 247,
        breakdown: { 5: 156, 4: 68, 3: 15, 2: 5, 1: 3 },
        items: [
          {
            id: '1',
            author: 'Sarah M.',
            rating: 5,
            date: '2024-01-15',
            title: 'Amazing sound quality!',
            content: 'These headphones exceeded my expectations. The noise cancellation is incredible and the battery life is exactly as advertised.',
            verified: true,
            helpful: 24,
            images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop']
          },
          {
            id: '2',
            author: 'Mike K.',
            rating: 4,
            date: '2024-01-12',
            title: 'Great for travel',
            content: 'Perfect for long flights. Comfortable to wear for hours and the noise cancellation works great.',
            verified: true,
            helpful: 18
          },
          {
            id: '3',
            author: 'Emma L.',
            rating: 5,
            date: '2024-01-10',
            title: 'Worth every penny',
            content: 'The build quality is excellent and the sound is crisp and clear. Highly recommend!',
            verified: true,
            helpful: 15
          }
        ]
      },
      relatedProducts: [
        {
          id: '2',
          name: 'Wireless Earbuds Pro',
          price: 199.99,
          image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=300&fit=crop',
          rating: 4.4
        },
        {
          id: '3',
          name: 'Studio Monitor Speakers',
          price: 499.99,
          image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=300&h=300&fit=crop',
          rating: 4.7
        },
        {
          id: '4',
          name: 'Audio Interface',
          price: 349.99,
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
          rating: 4.5
        }
      ],
      inStock: true,
      stockCount: 24
    };

    setProduct(mockProduct);
    setSelectedSize(mockProduct.variants.sizes[0]);
    setSelectedColor(mockProduct.variants.colors[0].name);
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast({
        title: 'Please select options',
        description: 'Please select size and color before adding to cart.',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'Added to cart!',
      description: `${quantity} x ${product?.name} added to your cart.`
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (reviewFormData.rating === 0) {
      toast({
        title: 'Please add a rating',
        description: 'Rating is required to submit a review.',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'Review submitted!',
      description: 'Thank you for your review. It will be published after verification.'
    });
    
    setShowReviewForm(false);
    setReviewFormData({ rating: 0, title: '', content: '', images: [] });
  };

  const filteredReviews = product?.reviews.items.filter(review => 
    reviewFilter ? review.rating === reviewFilter : true
  ).sort((a, b) => {
    switch (reviewSort) {
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'helpful':
        return b.helpful - a.helpful;
      default:
        return 0;
    }
  });

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">ShopifyPro</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => navigate('/')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Home</button>
              <button onClick={() => navigate('/products')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Products</button>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Collections</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Reviews</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Contact</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-gray-700 hover:text-emerald-600 transition-colors relative">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
              </button>
              <button onClick={() => navigate('/cart')} className="text-gray-700 hover:text-emerald-600 transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">2</span>
              </button>
            </div>
          </div>
        </div>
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
      </header>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <button onClick={() => navigate('/')} className="hover:text-emerald-600 transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => navigate('/products')} className="hover:text-emerald-600 transition-colors">Products</button>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-xl overflow-hidden border border-gray-200">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedImage(prev => prev > 0 ? prev - 1 : product.images.length - 1)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setSelectedImage(prev => prev < product.images.length - 1 ? prev + 1 : 0)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 bg-white rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-emerald-600' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-5 h-5 ${
                        star <= Math.floor(product.reviews.average) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-gray-600">({product.reviews.count} reviews)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-emerald-600">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                )}
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600">
                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Color</h3>
              <div className="flex gap-3">
                {product.variants.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`flex items-center gap-2 px-4 py-2 border-2 rounded-lg transition-colors ${
                      selectedColor === color.name 
                        ? 'border-emerald-600 bg-emerald-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div 
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: color.value }}
                    ></div>
                    <span className="text-sm font-medium">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-50 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300 font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="p-2 hover:bg-gray-50 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-600">{product.stockCount} in stock</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </button>
              <div className="flex gap-3">
                <button className="flex-1 bg-transparent border-2 border-emerald-600 hover:border-emerald-700 hover:bg-emerald-50 text-emerald-600 hover:text-emerald-700 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <Heart className="w-5 h-5" />
                  Add to Wishlist
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <div className="bg-white rounded-xl p-8 border border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-gray-800">Customer Reviews</h2>
              <button 
                onClick={() => setShowReviewForm(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Write a Review
              </button>
            </div>

            {/* Review Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">{product.reviews.average}</div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-6 h-6 ${
                        star <= Math.floor(product.reviews.average) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                </div>
                <p className="text-gray-600">Based on {product.reviews.count} reviews</p>
              </div>
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-3">
                    <span className="text-sm font-medium w-8">{rating}★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: `${(product.reviews.breakdown[rating] / product.reviews.count) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{product.reviews.breakdown[rating]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Filters */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">Filter by rating:</span>
                <select 
                  value={reviewFilter || ''}
                  onChange={(e) => setReviewFilter(e.target.value ? parseInt(e.target.value) : null)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                >
                  <option value="">All ratings</option>
                  <option value="5">5 stars</option>
                  <option value="4">4 stars</option>
                  <option value="3">3 stars</option>
                  <option value="2">2 stars</option>
                  <option value="1">1 star</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">Sort by:</span>
                <select 
                  value={reviewSort}
                  onChange={(e) => setReviewSort(e.target.value as 'newest' | 'oldest' | 'helpful')}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="helpful">Most helpful</option>
                </select>
              </div>
            </div>

            {/* Review List */}
            <div className="space-y-6">
              {filteredReviews?.map((review) => (
                <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900">{review.author}</span>
                        {review.verified && (
                          <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full font-medium">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              className={`w-4 h-4 ${
                                star <= review.rating 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300'
                              }`} 
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{review.title}</h4>
                  <p className="text-gray-600 mb-3">{review.content}</p>
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 mb-3">
                      {review.images.map((image, index) => (
                        <img 
                          key={index}
                          src={image} 
                          alt={`Review image ${index + 1}`}
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                        />
                      ))}
                    </div>
                  )}
                  <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                    Helpful ({review.helpful})
                  </button>
                </div>
              ))}
            </div>

            {/* Review Form Modal */}
            {showReviewForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Write a Review</h3>
                    <button 
                      onClick={() => setShowReviewForm(false)}
                      className="text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Rating *</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewFormData(prev => ({ ...prev, rating: star }))}
                            className={`w-8 h-8 ${
                              star <= reviewFormData.rating 
                                ? 'text-yellow-400' 
                                : 'text-gray-300 hover:text-yellow-400'
                            } transition-colors`}
                          >
                            <Star className="w-full h-full fill-current" />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Review Title</label>
                      <input 
                        type="text"
                        value={reviewFormData.title}
                        onChange={(e) => setReviewFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-emerald-500 focus:border-emerald-500"
                        placeholder="Summarize your experience"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Review *</label>
                      <textarea 
                        value={reviewFormData.content}
                        onChange={(e) => setReviewFormData(prev => ({ ...prev, content: e.target.value }))}
                        rows={4}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-emerald-500 focus:border-emerald-500"
                        placeholder="Tell us about your experience with this product"
                        required
                      ></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Add Photos (Optional)
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center">
                        <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Drag and drop or click to upload photos</p>
                      </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                      >
                        Submit Review
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.relatedProducts.map((relatedProduct) => (
              <div key={relatedProduct.id} className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="aspect-square bg-gray-100 relative">
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${
                            star <= Math.floor(relatedProduct.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({relatedProduct.rating})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-emerald-600">${relatedProduct.price}</span>
                    <button 
                      onClick={() => navigate(`/products/${relatedProduct.id}`)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

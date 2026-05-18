import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ShoppingCart, Star, Shield, ArrowLeft, Heart, Share2, Plus, Minus, Truck, RefreshCw, X, Facebook, Twitter, Copy, Check } from 'lucide-react';
import { formatPrice } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const isWishlisted = product ? isInWishlist(product.id) : false;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const toggleWishlist = () => {
    if (!product) return;
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(product?.name || '');

  useEffect(() => {
     if (product) {
       setSelectedImage(product.image);
     }
     window.scrollTo(0, 0);
  }, [id, product]);

  if (!product) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-orange-600 font-bold hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const images = product.images || [product.image, product.image, product.image, product.image];

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="py-6 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 mb-6 md:mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-3 md:space-y-4"
          >
            <div 
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              className="aspect-square rounded-2xl md:rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 max-w-md mx-auto lg:max-w-none relative cursor-zoom-in"
            >
                <motion.img
                    src={selectedImage || product.image}
                    alt={product.name}
                    animate={{
                      scale: isZoomed ? 2 : 1,
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30, mass: 0.5 }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                />
            </div>
            <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-md mx-auto lg:max-w-none">
                {images.map((img, idx) => (
                    <div 
                        key={idx} 
                        onClick={() => setSelectedImage(img)}
                        className={`aspect-square rounded-lg md:rounded-xl overflow-hidden bg-gray-50 border transition-all cursor-pointer ${selectedImage === img ? 'border-orange-500 opacity-100 ring-2 ring-orange-100' : 'border-gray-100 opacity-60 hover:opacity-100'}`}
                    >
                        <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full"
          >
            <div className="mb-4 md:mb-6">
                <span className="px-3 py-1 bg-orange-50 text-orange-600 text-[10px] md:text-xs font-black uppercase tracking-widest rounded-full">
                    {product.category}
                </span>
            </div>
            
            <h1 className="text-2xl md:text-4xl font-black text-gray-900 mb-2 md:mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 md:w-4 md:h-4 ${i < 4 ? 'fill-orange-400 text-orange-400' : 'text-gray-300'}`} />
                    ))}
                    <span className="text-xs md:text-sm font-bold text-gray-900 ml-2">4.2 (1.5k)</span>
                </div>
                <div className="h-4 w-px bg-gray-200" />
                <span className="text-xs md:text-sm font-bold text-green-600">In Stock ({product.stock})</span>
            </div>

            <p className="text-2xl md:text-4xl font-black text-gray-900 mb-6 md:mb-8">{formatPrice(product.price)}</p>
            
            <p className="text-gray-600 leading-relaxed text-base md:text-lg mb-8 md:mb-10">
              {product.description}
            </p>

            {/* Features */}
            {product.features && (
                <div className="mb-8 md:mb-10 space-y-2 md:space-y-3">
                    {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3" />
                            {feature}
                        </div>
                    ))}
                </div>
            )}

            {/* Actions */}
            <div className="space-y-6 mt-auto">
                <div className="flex flex-wrap gap-2 md:gap-4">
                    <div className="flex items-center bg-gray-100 rounded-xl p-1 h-12 md:h-14 w-28 md:w-32">
                        <button 
                          onClick={() => setQuantity(q => Math.max(1, q - 1))}
                          className="flex-1 flex justify-center text-gray-500 hover:text-orange-600"
                        >
                            <Minus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        </button>
                        <span className="w-6 md:w-8 text-center text-sm md:text-base font-bold">{quantity}</span>
                        <button 
                          onClick={() => setQuantity(q => q + 1)}
                          className="flex-1 flex justify-center text-gray-500 hover:text-orange-600"
                        >
                            <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        </button>
                    </div>
                    <button
                        onClick={() => {
                            addToCart(product, quantity);
                            navigate('/checkout');
                        }}
                        className="flex-1 h-12 md:h-14 bg-gray-900 text-white rounded-xl flex items-center justify-center gap-3 text-sm md:text-base font-bold hover:bg-orange-600 transition-all shadow-lg shadow-black/5"
                    >
                        <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                        Add to Cart
                    </button>
                    <div className="flex gap-2">
                        <button 
                            onClick={toggleWishlist}
                            className={`w-12 h-12 md:w-14 md:h-14 border rounded-xl flex items-center justify-center transition-all ${
                                isWishlisted 
                                ? 'bg-red-50 border-red-200 text-red-500 shadow-sm' 
                                : 'border-gray-200 text-gray-400 hover:bg-red-50 hover:text-red-500'
                            }`}
                        >
                            <Heart className={`w-4 h-4 md:w-5 md:h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                        </button>
                        <button 
                            onClick={() => setShowShareModal(true)}
                            className="w-12 h-12 md:w-14 md:h-14 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all text-gray-400"
                        >
                            <Share2 className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                    </div>
                </div>

                {/* Share Modal */}
                <AnimatePresence>
                    {showShareModal && (
                        <>
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setShowShareModal(false)}
                                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                            />
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-3xl shadow-2xl z-[101] overflow-hidden"
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-xl font-black text-gray-900">Share Product</h3>
                                        <button 
                                            onClick={() => setShowShareModal(false)}
                                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                        >
                                            <X className="w-5 h-5 text-gray-400" />
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 mb-6">
                                        <a 
                                            href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex flex-col items-center gap-2 p-4 bg-[#1877F2]/10 rounded-2xl hover:bg-[#1877F2]/20 transition-all group"
                                        >
                                            <Facebook className="w-6 h-6 text-[#1877F2]" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1877F2]">Facebook</span>
                                        </a>
                                        <a 
                                            href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex flex-col items-center gap-2 p-4 bg-[#1DA1F2]/10 rounded-2xl hover:bg-[#1DA1F2]/20 transition-all group"
                                        >
                                            <Twitter className="w-6 h-6 text-[#1DA1F2]" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1DA1F2]">Twitter</span>
                                        </a>
                                    </div>

                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Or Copy Link</p>
                                        <div className="flex items-center gap-2 p-2 bg-gray-50 border border-gray-100 rounded-xl">
                                            <input 
                                                readOnly
                                                value={window.location.href}
                                                className="flex-1 bg-transparent border-none text-xs text-gray-500 px-2 focus:ring-0 truncate"
                                            />
                                            <button 
                                                onClick={copyToClipboard}
                                                className={`p-2 rounded-lg transition-all ${copied ? 'bg-green-500 text-white' : 'bg-gray-900 text-white hover:bg-orange-600'}`}
                                            >
                                                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-gray-50/50 border-t border-gray-100 text-center">
                                    <p className="text-[10px] text-gray-400 font-medium tracking-tight">Share with your friends and family!</p>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>

                {/* Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-gray-100">
                    <div className="flex items-center text-[10px] md:text-xs text-gray-500">
                        <Truck className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-orange-500" />
                        Free Shipping Worldwide
                    </div>
                    <div className="flex items-center text-[10px] md:text-xs text-gray-500">
                        <RefreshCw className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-orange-500" />
                        30-Day Easy Returns
                    </div>
                    <div className="flex items-center text-[10px] md:text-xs text-gray-500">
                        <Shield className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-orange-500" />
                        Secure Payment
                    </div>
                </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <section className="mt-20 md:mt-32">
            <h2 className="text-xl md:text-2xl font-bold mb-8 md:mb-12">You Might Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {relatedProducts.map(p => (
                  <div key={p.id}>
                    <ProductCard product={p} />
                  </div>
                ))}
            </div>
        </section>
      </div>
    </main>
  );
}

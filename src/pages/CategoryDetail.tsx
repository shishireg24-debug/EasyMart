import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ArrowLeft, Filter, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { Category } from '../types';

export default function CategoryDetail() {
  const { name } = useParams();
  const categoryProducts = products.filter((p) => p.category === name);

  const categoryInfo = {
    Sneakers: {
      title: 'Premium Footwear',
      description: 'From high-performance running shoes to limited-edition street style.',
      banner: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1920'
    },
    Electronics: {
      title: 'Next-Gen Technology',
      description: 'Cutting-edge gadgets and essential electronics for the modern world.',
      banner: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1920'
    },
    Fashion: {
      title: 'Modern Essentials',
      description: 'Timeless style and contemporary fashion curated for your wardrobe.',
      banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920'
    }
  }[name as Category];

  return (
    <main className="pb-24">
      {/* Category Banner */}
      <section className="relative h-[50vh] md:h-[80vh] overflow-hidden bg-gray-100">
        <div className="absolute inset-0">
          <img
            src={categoryInfo?.banner}
            alt={name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
           <motion.div
             initial={{ opacity: 0, x: -50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="max-w-xl text-white"
           >
             <Link to="/" className="mb-4 md:mb-8 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-[10px] md:text-xs font-bold flex items-center hover:bg-white/20 transition-all border border-white/20 w-fit">
                <ArrowLeft className="w-3 h-3 mr-2" />
                Back to Home
             </Link>
             <motion.span
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="inline-block px-2 py-0.5 md:px-3 md:py-1 mb-3 md:mb-6 text-[10px] md:text-xs font-bold tracking-widest text-orange-400 uppercase bg-orange-400/10 rounded-full border border-orange-400/20"
             >
               {name} Collection
             </motion.span>
             <h1 className="text-3xl md:text-7xl font-bold mb-3 md:mb-6 leading-tight">
               {categoryInfo?.title}
             </h1>
             <p className="text-sm md:text-lg text-gray-300 leading-relaxed max-w-lg opacity-90">
               {categoryInfo?.description}
             </p>
           </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 md:mt-12">
        {/* Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 md:mb-12 py-4 md:py-6 border-b border-gray-100">
           <div className="flex items-center gap-2 md:gap-4">
              <button className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-gray-900 text-white rounded-lg text-xs md:text-sm font-bold">
                 <Filter className="w-3.5 h-3.5 md:w-4 md:h-4" />
                 Filter
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 border border-gray-200 text-gray-600 rounded-lg text-xs md:text-sm font-bold hover:bg-gray-50">
                 <SlidersHorizontal className="w-3.5 h-3.5 md:w-4 md:h-4" />
                 Sort
              </button>
           </div>
           <p className="text-gray-400 text-xs md:text-sm font-medium">
              <span className="text-gray-900 font-bold">{categoryProducts.length}</span> outcomes
           </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {categoryProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

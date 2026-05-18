import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-[60vh] md:h-[80vh] overflow-hidden bg-gray-100">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=1920"
          alt="Hero"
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
          className="max-w-xl text-white pt-8"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-2 py-0.5 md:px-3 md:py-1 mb-3 md:mb-6 text-[10px] md:text-xs font-bold tracking-widest text-orange-400 uppercase bg-orange-400/10 rounded-full border border-orange-400/20"
          >
            Spring Summer 2026
          </motion.span>
          <h1 className="text-2xl sm:text-5xl md:text-7xl font-black mb-3 md:mb-6 leading-tight">
            Elevate Your <br className="sm:hidden" /><span className="text-orange-500">Everyday</span> Gear.
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 md:mb-10 leading-relaxed max-w-lg opacity-90">
            Premium sneakers, electronics, and fashion essentials curated for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
            <Link
              to="/category/Sneakers"
              className="px-5 py-2.5 md:px-8 md:py-4 bg-orange-600 hover:bg-orange-700 text-white text-sm md:text-base font-bold rounded-lg md:rounded-xl flex items-center justify-center transition-all group w-full sm:w-auto"
            >
              Shop Sneakers
              <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/category/Electronics"
              className="px-5 py-2.5 md:px-8 md:py-4 bg-white/10 hover:bg-white/20 text-white text-sm md:text-base font-bold rounded-lg md:rounded-xl flex items-center justify-center backdrop-blur-sm transition-all border border-white/30 w-full sm:w-auto"
            >
              Browse Electronics
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-10 hidden lg:block"
      >
        <div className="p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center space-x-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50">
             <ShoppingBag className="text-white w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-orange-300 font-bold uppercase tracking-wider">Fast Shipping</p>
            <p className="text-white font-semibold">Free on orders $100+</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

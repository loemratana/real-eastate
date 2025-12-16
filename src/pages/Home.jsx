import { motion } from 'framer-motion';
import { properties } from '../data/properties';
import PropertyGrid from '../components/property/PropertyGrid';
import { Search, MapPin, Bed, Bath, Square } from 'lucide-react';
import { Link } from 'react-router-dom';
const featured = properties.filter(p => p.featured);
import { ArrowRight } from 'lucide-react'; // cleaner than raw SVG
export default function Home() {
  return (
    <>
      {/* HERO – Modern Glassmorphism + Parallax */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with subtle parallax */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        >
          <img
            src="https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg"
            alt="Luxury home"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight md:2 md:mb-6">
              Discover Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-pink-500">
                Perfect Home
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-12">
              Exclusive luxury residences in the world’s most coveted locations
            </p>
          </motion.div>

          {/* Modern Floating Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-3 flex flex-col md:flex-row items-center gap-3">
              <div className="flex items-center gap-3 flex-1 px-6">
                <MapPin className="w-6 h-6 text-amber-400" />
                <input
                  type="text"
                  placeholder="City, neighborhood or address..."
                  className="w-full bg-transparent text-white placeholder-gray-300 outline-none text-md"
                />
              </div>

              <div className="hidden md:flex items-center gap-4 px-4">
                <div className="flex items-center gap-2 text-gray-300">
                  <Bed className="w-5 h-5" />
                  <span>Beds</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Bath className="w-5 h-5" />
                  <span>Baths</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Square className="w-5 h-5" />
                  <span>Sq Ft</span>
                </div>
              </div>

              <button className="bg-gradient-to-r from-amber-500 to-pink-600 hover:from-amber-600 hover:to-pink-700 text-white font-semibold px-10 py-5 rounded-2xl flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                <Search className="w-5 h-5" />
                Find Properties
              </button>
            </div>
          </motion.div>

          {/* Trust badges / stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-20 flex flex-wrap justify-center gap-12 text-gray-300"
          >
            {[
              { number: "500+", label: "Luxury Listings" },
              { number: "98%", label: "Client Satisfaction" },
              { number: "10+", label: "Years Experience" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-white">{stat.number}</div>
                <div className="text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED PROPERTIES – Enhanced Section */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">
              Curated Selection
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mt-4">
              Featured Properties
            </h2>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              Hand-picked residences that define modern luxury living
            </p>
          </motion.div>

          <PropertyGrid properties={featured} />
          
         <div className="text-center mt-16">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                to="/properties"
                className="inline-flex items-center gap-3 
                            bg-black hover:bg-gray-900 text-white 
                            px-10 py-5 rounded-full 
                            font-medium text-lg 
                            transition-all duration-300 
                            shadow-xl hover:shadow-2xl"
                >
                View All Properties
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
            </motion.div>
            </div>
        </div>
      </section>
    </>
  );
}
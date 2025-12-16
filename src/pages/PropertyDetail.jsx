import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { properties } from '../data/properties';
import { Bed, Bath, Square, MapPin, Share2, Heart, ArrowLeft, Phone, Mail } from 'lucide-react';

export default function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find(p => p.id === Number(id));

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-2xl text-gray-600">Property not found</p>
          <Link to="/properties" className="mt-8 inline-block text-amber-600 hover:underline">
            ← Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Image + Overlay Info */}
      <section className="relative h-screen">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        >
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </motion.div>

        {/* Back Button */}
        <Link
          to="/properties"
          className="absolute top-8 left-8 z-20 flex items-center gap-3 bg-white/10 backdrop-blur-xl text-white px-6 py-4 rounded-full hover:bg-white/20 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Properties
        </Link>

        {/* Floating Actions */}
        <div className="absolute top-8 right-8 z-20 flex gap-4">
          <button className="p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/20 transition">
            <Share2 className="w-6 h-6 text-white" />
          </button>
          <button className="p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-red-500/30 transition">
            <Heart className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Property Info Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white"
        >
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">{property.title}</h1>
            <p className="text-2xl md:text-3xl flex items-center gap-3 opacity-90">
              <MapPin className="w-8 h-8" />
              {property.address}
            </p>

            <div className="flex flex-wrap gap-8 mt-8 text-lg">
              <div className="flex items-center gap-3">
                <Bed className="w-7 h-7" />
                <span>{property.bedrooms} Bedrooms</span>
              </div>
              <div className="flex items-center gap-3">
                <Bath className="w-7 h-7" />
                <span>{property.bathrooms} Bathrooms</span>
              </div>
              <div className="flex items-center gap-3">
                <Square className="w-7 h-7" />
                <span>{property.sqft.toLocaleString()} sqft</span>
              </div>
            </div>

            <div className="mt-10">
              <span className="text-6xl md:text-8xl font-bold">
                ${property.price.toLocaleString()}
              </span>
              <span className="text-2xl opacity-70 ml-2">USD</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Details Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          {/* Left Column - Description + Features */}
          <div className="md:col-span-2 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Overview</h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                {property.description || "An exquisite masterpiece of modern architecture nestled in one of the most prestigious neighborhoods. This stunning residence combines cutting-edge design with unparalleled luxury, offering the ultimate in sophisticated living."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-3xl font-bold mb-6">Key Features</h3>
              <div className="grid grid-cols-2 gap-6">
                {["Smart Home System", "Wine Cellar", "Home Theater", "Infinity Pool", "Panoramic Views", "Private Gym"].map((feature, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-lg">
                    <div className="w-3 h-3 bg-amber-500 rounded-full" />
                    <span className="text-lg font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:sticky md:top-32 h-fit"
          >
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Interested in this property?</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-pink-600 rounded-full" />
                  <div>
                    <p className="font-semibold text-lg">Sarah Chen</p>
                    <p className="text-gray-600">Luxury Property Specialist</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <a href="tel:+1234567890" className="flex items-center gap-4 bg-black text-white px-6 py-4 rounded-2xl hover:bg-gray-900 transition">
                    <Phone className="w-5 h-5" />
                    <span className="font-medium">Call Agent</span>
                  </a>
                  <a href="mailto:sarah@estatepro.co" className="flex items-center gap-4 border-2 border-black px-6 py-4 rounded-2xl hover:bg-black hover:text-white transition">
                    <Mail className="w-5 h-5" />
                    <span className="font-medium">Send Message</span>
                  </a>
                </div>

                <button className="w-full bg-gradient-to-r from-amber-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all">
                  Schedule Private Tour
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview */}
      {property.images.length > 1 && (
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Photo Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {property.images.slice(0, 8).map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="overflow-hidden rounded-2xl shadow-xl cursor-pointer"
                >
                  <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-64 object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { Link } from 'react-router-dom';

export default function PropertyCard({ property, index = 0 }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(property.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ y: -20 }}
    >
      <Link to={`/property/${property.id}`}>
        <div className="group relative bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="aspect-[4/3] relative overflow-hidden">
            <img 
              src={property.images[0]} 
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
            
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(property.id);
              }}
              className="absolute top-6 right-6 bg-white/90 p-3 rounded-full shadow-lg"
            >
              <Heart className={`w-6 h-6 transition ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </button>

            {property.featured && (
              <div className="absolute top-6 left-6 bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                FEATURED
              </div>
            )}
          </div>

          <div className="p-8">
            <p className="text-3xl font-bold text-primary">${property.price.toLocaleString()}</p>
            <h3 className="text-2xl font-semibold mt-2">{property.title}</h3>
            <p className="text-gray-600 mt-1">{property.address}</p>
            <div className="flex gap-6 mt-6 text-gray-700">
              <span>{property.bedrooms} Beds</span>
              <span>{property.bathrooms} Baths</span>
              <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
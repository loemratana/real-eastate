import { motion } from 'framer-motion';
import { Users, Award, Home, Heart } from 'lucide-react';
import Button from '../components/ui/Button';

export default function About() {
  const stats = [
    { icon: Home, value: "500+", label: "Properties Sold" },
    { icon: Users, value: "350+", label: "Happy Clients" },
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: Heart, value: "100%", label: "Client Satisfaction" },
  ];

  return (
    <div className="pt-24 pb-20 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920" 
          alt="Team" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">About EstatePro</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Turning dreams into addresses since 2010
          </p>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="py-24 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
            We believe everyone deserves their perfect home. With integrity, expertise, and 
            unwavering dedication, we guide our clients through every step of their real estate journey 
            — making the complex simple and the impossible possible.
          </p>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <stat.icon className="w-12 h-12 mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold">{stat.value}</div>
              <div className="text-lg mt-2 opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-24 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Find Your Dream Home?</h2>
          <Button size="lg" className="text-xl px-12">
            Browse Properties
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
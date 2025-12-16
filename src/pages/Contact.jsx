import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Contact() {
  const contactInfo = [
    { icon: Phone, text: "+1 (555) 123-4567" },
    { icon: Mail, text: "hello@estatepro.com" },
    { icon: MapPin, text: "123 Beverly Hills, CA 90210" },
    { icon: Clock, text: "Mon–Sun: 8:00 AM – 8:00 PM" },
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary py-24 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto px-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl md:text-2xl opacity-90">
            Your dream home is just one message away
          </p>
        </motion.div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input placeholder="First Name" />
                <Input placeholder="Last Name" />
              </div>
              <Input placeholder="Email Address" type="email" />
              <Input placeholder="Phone Number" type="tel" />
              <textarea
                rows={6}
                placeholder="Tell us about your dream home..."
                className="w-full px-6 py-4 text-lg bg-white border-2 border-gray-200 rounded-3xl outline-none focus:border-primary transition-all duration-300 resize-none"
              />
              <Button size="lg" className="w-full text-xl py-6">
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-4xl font-bold mb-10">Contact Information</h2>
              <div className="space-y-8">
                {contactInfo.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-lg"
                  >
                    <div className="p-4 bg-primary/10 rounded-full">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-medium">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 border-2 border-dashed rounded-3xl w-full h-96 flex items-center justify-center">
              <p className="text-2xl text-gray-500">Google Map Embed Here</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Menu, X, Home, Building2, Users, Mail, Key, Sparkles } from 'lucide-react';

const ModernEstateNav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll for dynamic blur/shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/properties", label: "Properties", icon: Building2 },
    { to: "/about", label: "About", icon: Users },
    { to: "/contact", label: "Contact", icon: Mail },
  ];

  return (
    <>
      {/* Floating Premium Navbar */}
      <motion.header
        initial={{ y: -120 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 22 }}
        className={`fixed top-4 left-4 right-4 z-50 pointer-events-none`}
      >
        <nav
          className={`
            max-w-7xl mx-auto pointer-events-auto
            flex items-center justify-between 
            px-6 py-4 rounded-full
            transition-all duration-500
            ${scrolled 
              ? 'bg-white/80 backdrop-blur-2xl shadow-2xl border border-white/20' 
              : 'bg-white/70 backdrop-blur-xl border border-transparent'
            }
          `}
        >
          {/* Logo - Premium Gradient */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 blur-xl bg-gradient-to-r from-amber-500 to-pink-600 opacity-70 group-hover:opacity-100 transition" />
              <Building2 className="relative w-9 h-9 md:w-10 md:h-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-pink-600" strokeWidth={2.5} />
            </div>
            <span className="text-2xl md:text-3xl font-black tracking-tighter">
              Estate<span className="text-amber-600">Pro</span>
            </span>
            <Sparkles className="w-5 h-5 text-amber-500 opacity-0 group-hover:opacity-100 transition" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative group text-gray-700 font-medium text-lg tracking-wide transition-all duration-300 hover:text-amber-600"
              >
                {item.label}
                <motion.span
                  layoutId="navbar-underline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-pink-500 rounded-full"
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileHover={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-amber-500 to-pink-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Key className="w-5 h-5" />
                Get Started
              </span>
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-3 rounded-full bg-white/50 backdrop-blur-md shadow-lg hover:bg-white/80 transition-all"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Full-Screen Menu - Luxury Overlay */}
      <motion.div
        initial={false}
        animate={mobileOpen ? "open" : "closed"}
        className="fixed inset-0 z-40 lg:hidden"
      >
        {/* Backdrop */}
        <motion.div
          variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Menu Panel */}
        <motion.div
          variants={{
            open: { x: 0, opacity: 1 },
            closed: { x: "100%", opacity: 0 },
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute right-0 top-0 h-full w-full max-w-sm bg-gradient-to-b from-slate-900 to-black text-white shadow-2xl"
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-12">
              <h3 className="text-2xl font-bold">Menu</h3>
              <button onClick={() => setMobileOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="space-y-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-4 text-2xl font-light hover:text-amber-400 transition py-3"
                  >
                    <item.icon className="w-7 h-7" />
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="absolute bottom-10 left-8 right-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-5 bg-gradient-to-r from-amber-500 to-pink-600 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-2xl"
              >
                <Key className="w-5 h-5" />
                Sign In / Register
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ModernEstateNav;
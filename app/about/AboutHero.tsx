'use client';

import { motion } from 'framer-motion';

const AboutHero = () => {
  return (
    <section 
      className="relative bg-cover bg-center bg-no-repeat min-h-[600px] flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=modern%20electronics%20store%20interior%20with%20sleek%20displays%20premium%20products%20clean%20minimalist%20design%20professional%20lighting%20contemporary%20retail%20space%20technology%20showcase&width=1200&height=600&seq=abouthero&orientation=landscape')`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-5xl font-bold mb-6">
              About <span className="text-indigo-400">Prime Shop</span>
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              We're more than just an electronics retailer. Since 2015, Prime Shop has been dedicated to bringing you the latest technology with exceptional service and unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                Our Products
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose Prime Shop?</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                    <i className="ri-award-line text-white text-xl"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Premium Quality</h4>
                    <p className="text-indigo-100 text-sm">Only authentic, high-quality products</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                    <i className="ri-truck-line text-white text-xl"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Fast Delivery</h4>
                    <p className="text-indigo-100 text-sm">Same-day delivery in major cities</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                    <i className="ri-customer-service-line text-white text-xl"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">24/7 Support</h4>
                    <p className="text-indigo-100 text-sm">Always here to help you</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
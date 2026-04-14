
'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts, getTrendingProducts } from '@/lib/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();
  const trendingProducts = getTrendingProducts();

  const categories = [
    {
      name: 'Smartphones',
      icon: 'ri-smartphone-line',
      image: 'https://readdy.ai/api/search-image?query=premium%20smartphones%20category%20showcase%20modern%20tech%20devices%20clean%20white%20background%20professional%20product%20photography&width=300&height=200&seq=catphones&orientation=landscape',
      href: '/shop?category=smartphones'
    },
    {
      name: 'Laptops',
      icon: 'ri-macbook-line',
      image: 'https://readdy.ai/api/search-image?query=premium%20laptops%20category%20showcase%20modern%20computing%20devices%20clean%20white%20background%20professional%20product%20photography&width=300&height=200&seq=catlaptops&orientation=landscape',
      href: '/shop?category=laptops'
    },
    {
      name: 'Headphones',
      icon: 'ri-headphone-line',
      image: 'https://readdy.ai/api/search-image?query=premium%20headphones%20category%20showcase%20modern%20audio%20devices%20clean%20white%20background%20professional%20product%20photography&width=300&height=200&seq=catheadphones&orientation=landscape',
      href: '/shop?category=headphones'
    },
    {
      name: 'Accessories',
      icon: 'ri-gamepad-line',
      image: 'https://readdy.ai/api/search-image?query=premium%20tech%20accessories%20category%20showcase%20modern%20electronic%20accessories%20clean%20white%20background%20professional%20product%20photography&width=300&height=200&seq=cataccessories&orientation=landscape',
      href: '/shop?category=accessories'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Designer',
      image: 'https://readdy.ai/api/search-image?query=professional%20woman%20smiling%20portrait%20clean%20background%20modern%20business%20headshot&width=80&height=80&seq=sarah&orientation=squarish',
      content: 'Amazing quality products and super fast delivery! My new MacBook Pro arrived in perfect condition.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer',
      image: 'https://readdy.ai/api/search-image?query=professional%20man%20smiling%20portrait%20clean%20background%20modern%20business%20headshot&width=80&height=80&seq=michael&orientation=squarish',
      content: 'Prime Shop has the best prices and customer service. Highly recommend for all tech needs!',
      rating: 5
    },
    {
      name: 'Emma Davis',
      role: 'Marketing Manager',
      image: 'https://readdy.ai/api/search-image?query=professional%20woman%20smiling%20portrait%20clean%20background%20modern%20business%20headshot&width=80&height=80&seq=emma&orientation=squarish',
      content: 'Love the user experience and product quality. My go-to store for electronics.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <HeroSection />

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600">Discover our wide range of premium electronics</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.a
                key={category.name}
                href={category.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg shadow-md overflow-hidden group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <i className={`${category.icon} text-4xl mb-2`}></i>
                      <h3 className="text-xl font-semibold">{category.name}</h3>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-lg text-gray-600">Hand-picked products with the best value</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trending Now</h2>
            <p className="text-lg text-gray-600">Most popular products this week</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {trendingProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600">Real reviews from satisfied customers</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover object-top mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400"></i>
                  ))}
                </div>
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-lg text-indigo-100 mb-8">
              Subscribe to our newsletter for exclusive deals and latest product updates
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-transparent focus:border-indigo-300 focus:ring-2 focus:ring-indigo-300 focus:outline-none text-sm"
              />
              <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

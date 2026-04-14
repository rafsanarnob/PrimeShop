'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Latest iPhone 15 Pro Max',
      subtitle: 'Titanium. So strong. So light. So Pro.',
      description: 'Experience the most powerful iPhone ever with A17 Pro chip and revolutionary camera system.',
      price: '$1,199',
      originalPrice: '$1,299',
      image: 'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20Max%20hero%20banner%20modern%20tech%20workspace%20premium%20smartphone%20elegant%20product%20photography%20clean%20minimalist%20background&width=800&height=600&seq=heroiphone15&orientation=landscape',
      link: '/product/1'
    },
    {
      title: 'MacBook Pro 14"',
      subtitle: 'Supercharged by M3 Pro',
      description: 'Built for all types of creatives. Powerful performance meets stunning design.',
      price: '$1,999',
      originalPrice: '$2,199',
      image: 'https://readdy.ai/api/search-image?query=MacBook%20Pro%2014%20inch%20hero%20banner%20modern%20creative%20workspace%20premium%20laptop%20professional%20photography%20clean%20minimalist%20background&width=800&height=600&seq=heromacbook&orientation=landscape',
      link: '/product/2'
    },
    {
      title: 'Sony WH-1000XM5',
      subtitle: 'Industry-leading noise cancellation',
      description: 'Premium sound quality with all-day comfort. The perfect audio companion.',
      price: '$399',
      originalPrice: '$449',
      image: 'https://readdy.ai/api/search-image?query=Sony%20WH-1000XM5%20headphones%20hero%20banner%20modern%20audio%20workspace%20premium%20design%20clean%20minimalist%20background&width=800&height=600&seq=herosony&orientation=landscape',
      link: '/product/3'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[600px] flex items-center">
          {slides.map((slide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ 
                opacity: currentSlide === index ? 1 : 0,
                x: currentSlide === index ? 0 : 100
              }}
              transition={{ duration: 0.5 }}
              className={`absolute inset-0 flex items-center ${
                currentSlide === index ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-xl lg:text-2xl text-indigo-600 font-medium mt-2">
                      {slide.subtitle}
                    </p>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-gray-600 leading-relaxed"
                  >
                    {slide.description}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center space-x-4"
                  >
                    <span className="text-3xl font-bold text-gray-900">{slide.price}</span>
                    <span className="text-xl text-gray-500 line-through">{slide.originalPrice}</span>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                      Save {Math.round(((parseInt(slide.originalPrice.replace('$', '').replace(',', '')) - parseInt(slide.price.replace('$', '').replace(',', ''))) / parseInt(slide.originalPrice.replace('$', '').replace(',', ''))) * 100)}%
                    </span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                    <Link
                      href={slide.link}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold text-center transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Shop Now
                    </Link>
                    <Link
                      href="/shop"
                      className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-3 rounded-lg font-semibold text-center transition-colors whitespace-nowrap cursor-pointer"
                    >
                      View All Products
                    </Link>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative"
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-auto max-h-[500px] object-cover object-top rounded-2xl shadow-2xl"
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all z-10 cursor-pointer"
          >
            <i className="ri-arrow-left-line text-xl"></i>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all z-10 cursor-pointer"
          >
            <i className="ri-arrow-right-line text-xl"></i>
          </button>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                  currentSlide === index ? 'bg-indigo-600' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
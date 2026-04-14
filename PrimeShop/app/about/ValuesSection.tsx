'use client';

import { motion } from 'framer-motion';

const ValuesSection = () => {
  const values = [
    {
      title: 'Customer First',
      description: 'Every decision we make is guided by what\'s best for our customers. Your satisfaction is our top priority.',
      icon: 'ri-user-heart-line',
      color: 'bg-blue-500'
    },
    {
      title: 'Quality Assurance',
      description: 'We partner only with trusted brands and thoroughly test every product before it reaches you.',
      icon: 'ri-shield-check-line',
      color: 'bg-green-500'
    },
    {
      title: 'Innovation',
      description: 'We stay ahead of technology trends to bring you the latest and most innovative products.',
      icon: 'ri-lightbulb-line',
      color: 'bg-yellow-500'
    },
    {
      title: 'Transparency',
      description: 'Honest pricing, clear policies, and transparent communication in everything we do.',
      icon: 'ri-eye-line',
      color: 'bg-purple-500'
    },
    {
      title: 'Sustainability',
      description: 'Committed to environmental responsibility through eco-friendly practices and recycling programs.',
      icon: 'ri-leaf-line',
      color: 'bg-green-600'
    },
    {
      title: 'Community',
      description: 'Building strong relationships with our customers, partners, and local communities.',
      icon: 'ri-team-line',
      color: 'bg-indigo-500'
    }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            These principles guide everything we do and shape the way we serve our customers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow group"
            >
              <div className={`w-16 h-16 ${value.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <i className={`${value.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
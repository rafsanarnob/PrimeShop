'use client';

import { motion } from 'framer-motion';

const CompanyHistory = () => {
  const timeline = [
    {
      year: '2015',
      title: 'The Beginning',
      description: 'Prime Shop was founded with a vision to make premium electronics accessible to everyone.',
      icon: 'ri-rocket-line'
    },
    {
      year: '2017',
      title: 'First Milestone',
      description: 'Reached 10,000 satisfied customers and expanded to 5 major cities.',
      icon: 'ri-flag-line'
    },
    {
      year: '2019',
      title: 'Digital Innovation',
      description: 'Launched our advanced e-commerce platform with AI-powered recommendations.',
      icon: 'ri-computer-line'
    },
    {
      year: '2021',
      title: 'Global Expansion',
      description: 'Extended our services nationwide and partnered with 50+ premium brands.',
      icon: 'ri-global-line'
    },
    {
      year: '2023',
      title: 'Sustainability Focus',
      description: 'Introduced eco-friendly packaging and electronic recycling programs.',
      icon: 'ri-leaf-line'
    },
    {
      year: '2024',
      title: 'Future Ready',
      description: 'Continuing to innovate with cutting-edge technology and exceptional service.',
      icon: 'ri-star-line'
    }
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From a small startup to a leading electronics retailer, here's how we've evolved over the years
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="https://readdy.ai/api/search-image?query=modern%20technology%20company%20office%20workspace%20team%20collaboration%20innovation%20electronics%20retail%20business%20professional%20environment&width=600&height=400&seq=companyoffice&orientation=landscape"
              alt="Prime Shop Office"
              className="w-full h-80 object-cover object-top rounded-lg shadow-lg"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Prime Shop, we believe technology should enhance lives, not complicate them. Our mission is to provide 
              cutting-edge electronics with exceptional customer service, making innovation accessible to everyone.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We carefully curate our product selection, partnering only with trusted brands that share our commitment 
              to quality and innovation. Every purchase is backed by our satisfaction guarantee and expert support team.
            </p>
          </motion.div>
        </div>

        <div className="relative">
          <div className="absolute left-4 lg:left-1/2 lg:transform lg:-translate-x-0.5 h-full w-0.5 bg-indigo-200"></div>
          
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex-col lg:flex-row`}
              >
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                  <div className="bg-white rounded-lg shadow-md p-6 ml-8 lg:ml-0">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                        <i className={`${item.icon} text-indigo-600 text-xl`}></i>
                      </div>
                      <div>
                        <span className="text-2xl font-bold text-indigo-600">{item.year}</span>
                        <h4 className="text-xl font-semibold text-gray-900">{item.title}</h4>
                      </div>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
                
                <div className="absolute left-4 lg:left-1/2 lg:transform lg:-translate-x-1/2 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white shadow-lg"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;
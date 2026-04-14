'use client';

import { motion } from 'framer-motion';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'David Rodriguez',
      role: 'CEO & Founder',
      image: 'https://readdy.ai/api/search-image?query=professional%20business%20executive%20CEO%20portrait%20clean%20background%20confident%20leadership%20professional%20headshot&width=300&height=300&seq=david&orientation=squarish',
      bio: 'With 15 years in tech retail, David founded Prime Shop to revolutionize electronics shopping.',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Jennifer Kim',
      role: 'Chief Technology Officer',
      image: 'https://readdy.ai/api/search-image?query=professional%20female%20technology%20executive%20CTO%20portrait%20clean%20background%20confident%20tech%20leader%20professional%20headshot&width=300&height=300&seq=jennifer&orientation=squarish',
      bio: 'Jennifer leads our technology initiatives, ensuring our platform stays cutting-edge and user-friendly.',
      social: {
        linkedin: '#',
        github: '#'
      }
    },
    {
      name: 'Marcus Thompson',
      role: 'Head of Operations',
      image: 'https://readdy.ai/api/search-image?query=professional%20operations%20manager%20portrait%20clean%20background%20experienced%20business%20leader%20professional%20headshot&width=300&height=300&seq=marcus&orientation=squarish',
      bio: 'Marcus oversees our logistics and ensures every order reaches customers quickly and safely.',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Sarah Chen',
      role: 'Customer Experience Director',
      image: 'https://readdy.ai/api/search-image?query=professional%20customer%20service%20director%20portrait%20clean%20background%20friendly%20approachable%20business%20leader%20professional%20headshot&width=300&height=300&seq=sarahchen&orientation=squarish',
      bio: 'Sarah is passionate about creating exceptional customer experiences and building lasting relationships.',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Alex Johnson',
      role: 'Product Manager',
      image: 'https://readdy.ai/api/search-image?query=professional%20product%20manager%20portrait%20clean%20background%20innovative%20tech%20professional%20business%20leader%20professional%20headshot&width=300&height=300&seq=alex&orientation=squarish',
      bio: 'Alex curates our product selection, working closely with brands to bring you the best technology.',
      social: {
        linkedin: '#',
        dribbble: '#'
      }
    },
    {
      name: 'Lisa Wang',
      role: 'Marketing Director',
      image: 'https://readdy.ai/api/search-image?query=professional%20marketing%20director%20portrait%20clean%20background%20creative%20business%20leader%20professional%20headshot&width=300&height=300&seq=lisa&orientation=squarish',
      bio: 'Lisa drives our brand strategy and ensures our message reaches the right customers.',
      social: {
        linkedin: '#',
        instagram: '#'
      }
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
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The passionate individuals behind Prime Shop who work tirelessly to serve you better
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-shadow"
            >
              <div className="relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-indigo-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                <div className="flex space-x-3">
                  {Object.entries(member.social).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      className="w-8 h-8 bg-slate-100 hover:bg-indigo-600 rounded-full flex items-center justify-center transition-colors group cursor-pointer"
                    >
                      <i className={`ri-${platform}-line text-slate-600 group-hover:text-white`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-indigo-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Want to Join Our Team?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We're always looking for talented individuals who share our passion for technology and customer service. 
              Check out our current openings and become part of the Prime Shop family.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              View Career Opportunities
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
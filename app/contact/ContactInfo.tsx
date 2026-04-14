
'use client';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: 'ri-phone-line',
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      description: 'Mon-Fri 9AM-6PM EST'
    },
    {
      icon: 'ri-mail-line',
      title: 'Email',
      details: ['support@primeshop.com', 'sales@primeshop.com'],
      description: 'We reply within 24 hours'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Address',
      details: ['123 Commerce Street', 'New York, NY 10001'],
      description: 'Visit our showroom'
    },
    {
      icon: 'ri-time-line',
      title: 'Business Hours',
      details: ['Monday - Friday: 9AM - 6PM', 'Saturday: 10AM - 4PM'],
      description: 'Sunday: Closed'
    }
  ];

  const socialLinks = [
    { icon: 'ri-facebook-fill', href: '#', label: 'Facebook' },
    { icon: 'ri-twitter-fill', href: '#', label: 'Twitter' },
    { icon: 'ri-instagram-fill', href: '#', label: 'Instagram' },
    { icon: 'ri-linkedin-fill', href: '#', label: 'LinkedIn' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
        <p className="text-gray-600 mb-8">
          Have questions about our products or need help with your order? We're here to help! 
          Reach out to us through any of the following methods.
        </p>
      </div>

      <div className="space-y-6">
        {contactDetails.map((item, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <i className={`${item.icon} text-indigo-600 text-xl`}></i>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
              {item.details.map((detail, idx) => (
                <p key={idx} className="text-gray-600">{detail}</p>
              ))}
              <p className="text-sm text-gray-500 mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h3>
        <div className="flex space-x-4">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
              aria-label={social.label}
            >
              <i className={`${social.icon} text-lg`}></i>
            </a>
          ))}
        </div>
      </div>

      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
        <div className="flex items-center mb-2">
          <i className="ri-customer-service-line text-indigo-600 text-xl mr-2"></i>
          <h3 className="text-lg font-semibold text-indigo-900">24/7 Support</h3>
        </div>
        <p className="text-indigo-700 text-sm">
          Need immediate assistance? Our customer support team is available round the clock 
          to help you with any urgent inquiries.
        </p>
      </div>
    </div>
  );
};

export default ContactInfo;

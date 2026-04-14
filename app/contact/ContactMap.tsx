
'use client';

const ContactMap = () => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Visit Our Store</h2>
        <p className="text-gray-600">
          Come visit our showroom to see our latest products and get hands-on experience with our electronics.
        </p>
      </div>
      
      <div className="h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.0!2d-74.0059!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjEiTiA3NMKwMDAnMjEuMiJX!5e0!3m2!1sen!2sus!4v1635959999999!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Prime Shop Location"
        />
      </div>
      
      <div className="p-6 bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <i className="ri-car-line text-green-600"></i>
            </div>
            <div>
              <p className="font-medium text-gray-900">Free Parking</p>
              <p className="text-sm text-gray-600">Available on-site</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <i className="ri-subway-line text-blue-600"></i>
            </div>
            <div>
              <p className="font-medium text-gray-900">Public Transit</p>
              <p className="text-sm text-gray-600">2 blocks from station</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <i className="ri-wheelchair-line text-purple-600"></i>
            </div>
            <div>
              <p className="font-medium text-gray-900">Accessible</p>
              <p className="text-sm text-gray-600">Wheelchair friendly</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMap;

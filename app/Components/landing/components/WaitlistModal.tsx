import React, { useState } from 'react';

interface WaitlistModalProps {
  onClose: () => void;
}

const WaitlistModal: React.FC<WaitlistModalProps> = ({  onClose }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    email: ''
  });

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
        ...formData,
        [name]: value
    });
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Add your API call here
    alert(`Submitted!\nBusiness: ${formData.businessName}\nEmail: ${formData.email}`);
};

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Left side - Image with Logo (hidden on mobile) */}
        <div 
          className="hidden md:flex md:w-1/2 bg-cover bg-center relative" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-30" />
          <div className="relative z-10 flex items-center justify-center w-full p-8">
            <h1 className="text-6xl font-bold text-white">
              Local<span className="text-orange-500">Notes</span>
            </h1>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col relative">
          
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Mobile Logo (visible only on mobile) */}
          <div className="md:hidden mb-8 text-center">
            <h1 className="text-4xl font-bold">
              Local<span className="text-orange-500">Notes</span>
            </h1>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              JOIN OUR WAITLIST
            </h2>
            
            <p className="text-gray-600 text-center mb-8 text-sm md:text-base px-4">
              Be among the first to access LocalNotes and connect with users who 
              discover places based on personality, not popularity.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="businessName"
                  placeholder="Enter business name"
                  value={formData.businessName}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-50 border-0 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  required
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-50 border-0 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 text-lg"
              >
                Submit
              </button>
            </form>

            <p className="text-center text-gray-500 text-sm mt-6">
              No spam. Business access only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitlistModal;
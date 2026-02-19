import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import accountServices from '~/http/account-api/account.services';
import { enqueueSnackbar } from 'notistack';

interface WaitlistModalProps {
  onClose: () => void;
}

const WaitlistModal: React.FC<WaitlistModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    business_name: '',
    email: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const res = await accountServices.createWaitlist(formData);
      
      if (res?.data) {
        setIsSuccess(true);
        enqueueSnackbar({
          variant: 'success',
          message: 'Successfully joined the waitlist! We\'ll be in touch soon.',
        });
        
        // Close modal after 2 seconds
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (err: any) {
      console.error('Waitlist submission error:', err);
      const errorMessage = err?.response?.data?.message || 'Failed to join waitlist. Please try again.';
      setError(errorMessage);
      enqueueSnackbar({
        variant: 'error',
        message: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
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
            disabled={isSubmitting}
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
            {/* Success State */}
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                    <Icon icon="mdi:check-circle" className="text-green-600" width="48" height="48" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  You're on the list!
                </h2>
                <p className="text-gray-600 text-lg mb-2">
                  Welcome to LocalNotes waitlist
                </p>
                <p className="text-gray-500 text-sm">
                  We'll reach out to <span className="font-semibold">{formData.email}</span> soon with next steps.
                </p>
              </div>
            ) : (
              <>
                {/* Form State */}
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
                      name="business_name"
                      placeholder="Enter business name"
                      value={formData.business_name}
                      onChange={handleChange}
                      className={`w-full px-6 py-4 bg-gray-50 border-0 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                        error ? 'ring-2 ring-red-500' : 'focus:ring-orange-500'
                      }`}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-6 py-4 bg-gray-50 border-0 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                        error ? 'ring-2 ring-red-500' : 'focus:ring-orange-500'
                      }`}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <Icon icon="mdi:alert-circle" className="text-red-600" width="20" height="20" />
                      <p className="text-sm text-red-600">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Icon icon="eos-icons:loading" width="24" height="24" />
                        Submitting...
                      </>
                    ) : (
                      'Submit'
                    )}
                  </button>
                </form>

                <p className="text-center text-gray-500 text-sm mt-6">
                  No spam. Business access only.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitlistModal;
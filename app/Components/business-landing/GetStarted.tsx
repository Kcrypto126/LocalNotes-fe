import React from 'react';
import { Icon } from '@iconify/react';

export default function GetStarted() {
  const steps = [
    {
      icon: "mdi:check",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
      title: "Claim a Business",
      description: "Search for your business by name or address. If it appears, click \"Claim This Business.\" Can't find it? You can add it manually."
    },
    {
      icon: "mdi:briefcase",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
      title: "Create Business Account",
      description: "Sign up with your business details to access your dashboard and manage your profile."
    },
    {
      icon: "mdi:credit-card",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
      title: "Business Verification",
      description: "Submit a business email, optional phone number, and a verification document (like a business licence). We'll review and notify you once approved."
    }
  ];

  return (
    <div className="min-h-screen mt-16 bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Get Started In 3 Quick Steps
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get started in minutes no technical skills needed. Easily upload your business and start using our smart tools
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Icon */}
              <div className={`${step.iconBg} ${step.iconColor} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
                <Icon icon={step.icon} className="w-6 h-6" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
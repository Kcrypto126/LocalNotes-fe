import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@iconify/react';
import FAQSVG from "~/assets/illustrations/FAQ.svg"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How does Localnotes determine my business ranking in local search?",
      answer: "Your visibility is influenced by profile completeness, engagement (views, saves, lists), and relevance to user searches. Regular updates, photos, and active list management help improve your rank."
    },
    {
      question: "Can I integrate with Google Maps or other location tools?",
      answer: "Yes. When you claim or add your business, we use the Google Maps API to verify your location. Your business will also show on the map view within MyList's platform"
    },
    {
      question: "What image formats and sizes are supported?",
      answer: "You can upload .JPG, .PNG, or .WEBP formats. We recommend images under 2MB with a minimum resolution of 800x600px for best display quality."
    },
    {
      question: "How is business engagement data collected and displayed?",
      answer: "Localnotes tracks real-time interactions including profile views, list saves, clicks, and photo views. This data is available on your dashboard with breakdowns by date and activity type."
    },
    {
      question: "Is there an API to manage my business data externally?",
      answer: "Currently, Localnotes doesn't offer a public API. All updates must be done through your business dashboard. API access may be included in future premium plans."
    },
    {
      question: "Can I have multiple admins managing one business account?",
      answer: "Yes. After verifying your business, you can invite team members and assign roles (e.g., Admin, Editor, Viewer) within your business dashboard."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  };

  const answerVariants = {
    collapsed: { 
      height: 0,
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut" as const
      }
    },
    expanded: { 
      height: "auto" as const,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeInOut" as const
      }
    }
  };

  const iconVariants = {
    collapsed: { rotate: 0 },
    expanded: { rotate: 90 }
  };

  const bulletIconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 200, damping: 10 }
    }
  };

  return (
    <div className="bg-white flex flex-col-reverse lg:flex-row">
      {/* Left Side - Decorative Orange Panel */}
      <div className="lg:w-1/4 xl:w-1/3 n">
        <img src={FAQSVG} alt="" />
      </div>

      {/* Right Side - FAQ Content */}
      <div className="w-full lg:w-3/4 xl:w-2/3 px-6 sm:px-12 lg:px-16 xl:px-24 py-8 lg:py-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-black">
              Frequently asked questions
            </h1>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-base lg:text-lg">
            <p>Questions you might ask about our product and services.</p>
          </div>
        </motion.div>

        {/* FAQ List */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="space-y-1"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="border-b border-gray-200"
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full py-6 flex items-start justify-between text-left hover:bg-gray-50 transition-colors duration-200 group"
                whileHover={{ backgroundColor: "rgba(249, 250, 251, 1)" }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center flex-1 pr-4">
                  <motion.div
                    variants={bulletIconVariants}
                    className="mr-3 mt-1"
                  >                     
                  <Icon 
                        icon="mdi:circle" 
                        className="size-3 text-black" 
                      />
   
                  </motion.div>
                  <span className="text-base lg:text-2xl font-bold text-black group-hover:text-gray-700 transition-colors">
                    {faq.question}
                  </span>
                </div>
                <motion.div 
                  className="shrink-0 mt-1"
                  variants={iconVariants}
                  animate={openIndex === index ? "expanded" : "collapsed"}
                  transition={{ duration: 0.3 }}
                >
                  <Icon 
                    icon="mdi:chevron-right" 
                    className="w-5 h-5 text-gray-600" 
                  />
                </motion.div>
              </motion.button>
              
              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial="collapsed"
                    animate="expanded"
                    exit="collapsed"
                    variants={answerVariants}
                    className="overflow-hidden"
                  >
                    <div className="pl-12 pr-4 pb-6 text-gray-700 text-sm lg:text-base leading-relaxed flex items-start gap-2">
                      <Icon 
                        icon="mdi:message-text-outline" 
                        className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" 
                      />
                      <span>{faq.answer}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
import React from "react";
import { motion } from "framer-motion";
import one from "~/assets/images/user-one.png";
import two from "~/assets/images/user-two.png";
import three from "~/assets/images/user-three.png";
import whylocal from "~/assets/images/whylocalnotes.png";

export default function WhyLocalNotes() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const customers = [one, two, three];

  return (
    <div className="bg-light">
      {/* Desktop Version */}
      <div className="">
        <div className="max-w-screen-2xl  md:w-11/12 mx-auto py-8 lg:py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="flex flex-col lg:flex-row justify-between items-start mb-16 mx-auto w-[85%]"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-3xl lg:text-6xl font-bold text-black"
            >
              Why Choose Localnotes?
            </motion.h1>

            <motion.div variants={fadeInUp} className="text-left lg:text-right max-w-md">
              <p className="text-sm lg:text-lg text-black mb-1">
                Take control of your business presence online.
              </p>
              <p className="text-sm lg:text-lg text-black">
                Localnotes helps you attract, engage, and grow with ease.
              </p>
            </motion.div>
          </motion.div>

          {/* Content Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-4 lg:gap-2"
          >
            {/* Left Card */}
            <motion.div
              variants={fadeInLeft}
              className="bg-white rounded-3xl p-6 lg:py-6 hover:shadow-xl transition-shadow duration-300 lg:max-h-[350px] mx-auto w-[85%]"
            >
              <div className="flex -space-x-3 mb-6">
                {customers.map((src, index) => (
                  <motion.img
                    key={index}
                    src={src}
                    alt={`Customer ${index + 1}`}
                    className="w-16 h-16 rounded-full border-4 border-white"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  />
                ))}
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">
                More Visibility, More Customers
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Getting your business listed means more people will discover
                you. It's a powerful tool to increase your exposure in local
                searches.
              </p>
            </motion.div>

            {/* Center Image */}
            <motion.div
              variants={scaleIn}
              className="lg:rounded-3xl lg:overflow-clip lg:max-h-[350px] flex flex-col lg:flex-row items-center"
            >
              <div className="w-full lg:w-[55%]">
                <img
                src={whylocal}
                alt="Business analytics"
                className="w-full object-contain transition-transform duration-300"
              />
              </div>
              <div
                className="bg-white w-full lg:w-[45%] p-8 lg:p-16 flex flex-col justify-between hover:shadow-xl h-full transition-shadow duration-300"
              >
                <div>
                  <h3 className="text-2xl font-black text-black mb-4">
                    Total Control Over Your Business Page
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    Unlike other directories, you control your business profile.
                    You can update details, upload images, and create lists
                    whenever you want.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold py-2.5 px-6 rounded-xl transition-colors duration-300 w-fit"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>


   
    </div>
  );
}

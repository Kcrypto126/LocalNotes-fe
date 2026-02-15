import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import bg from "~/assets/images/iPhone16 Pro.png";
import { Icon } from '@iconify/react';
import localNotes from "~/assets/images/LocalNotes.png";

export default function MobileAppPromo() {
  const bgRef = useRef(null);
  const localNotesRef = useRef(null);
  
  const isBgInView = useInView(bgRef, { once: true, amount: 0.3 });
  const isLocalNotesInView = useInView(localNotesRef, { once: true, amount: 0.2 });

  return (
    <div className='py-12'>
      <div className="relative min-h-fit md:w-11/12 md:mx-auto bg-primary lg:rounded-3xl overflow-hidden mt-12">
        <div className="relative z-10 flex flex-col md:flex-row items-start lg:items-center justify-between px-4 lg:px-8 md:px-16 py-12 max-md:pb-72 md:py-20 gap-8 md:gap-12">
          
          <motion.div 
            className="flex-1 text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={isBgInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
              Share your <br className='md:hidden block' /> perspective.<br className='' />
              Discover aligned<br />
              recommendations.
            </h1>
            
            <p className="text-white text-lg md:text-xl mb-8 opacity-90">
              Available on iOS and Android
            </p>
            
            {/* App Store Buttons */}
            <div className="flex gap-2 lg:gap-4 justify-start max-md:pb-32">
              <motion.a
                href="#"
                className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl min-w-[160px] lg:min-w-[200px]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </motion.a>
              
              <motion.a
                href="#"
                className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl min-w-[160px] lg:min-w-[200px]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon icon="logos:google-play-icon" width="24" height="24" />
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </motion.a>
            </div>
          </motion.div>
          
          <div ref={bgRef}>
            <motion.img
              src={bg}
              alt="Phone showing LocalRates app"
              className="w-full lg:w-1/2 h-auto transform scale-[1.5] transition-transform duration-300 absolute bottom-16 lg:bottom-0 right-0"
              initial={{ x: 300, opacity: 0 }}
              animate={isBgInView ? { 
                x: 0, 
                opacity: 1,
              } : { 
                x: 300, 
                opacity: 0,
              }}
              transition={{
                duration: 0.9,
                ease: "easeOut",
                delay: 0.2,
              }}
            />
          </div>
        </div>
      </div>
      
      <div className='w-11/12 mx-auto mt-8 h-fit' ref={localNotesRef}>
        <motion.img
          src={localNotes}
          alt="LocalNotes app screenshot"
          className="w-full h-full"
          initial={{ 
            y: -200, 
            opacity: 0,
          }}
          animate={isLocalNotesInView ? { 
            y: 0, 
            opacity: 1,
          } : { 
            y: -200, 
            opacity: 0,
          }}
          transition={{
            duration: 1.2,
            ease: [0.34, 1.56, 0.64, 1], // Bouncy easing for drop effect
            delay: 0.4,
          }}
        />
      </div>
    </div>
  );
}
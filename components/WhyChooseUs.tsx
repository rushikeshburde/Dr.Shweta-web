import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../constants';

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-primary-50 relative overflow-hidden">
      {/* Background Image with 70% opacity */}
      <div
        className="absolute inset-0 z-0 opacity-70"
        style={{
          backgroundImage: "url('/bg3.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-slate-900 font-semibold tracking-wide uppercase mb-3"
          >
            Why Choose Us
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold text-slate-900"
          >
            Trusted by Thousands
          </motion.h3>
        </div>

        <div className="max-w-6xl mx-auto pb-10">
          <StyledWrapper>
            <div className="glass-container flex flex-wrap justify-center gap-y-16 lg:gap-y-0">
              {WHY_CHOOSE_US.map((item, index) => {
                // Calculate rotation based on index to create a fanned out effect
                // -15, -5, 5, 15 etc.
                const rotation = (index - (WHY_CHOOSE_US.length - 1) / 2) * 10;

                return (
                  <div
                    key={index}
                    data-text={item.title}
                    style={{ '--r': rotation } as React.CSSProperties}
                    className="glass"
                  >
                    <div className="icon-wrapper">
                      {item.icon}
                    </div>
                    <div className="glass-content">
                      <p className="text-sm md:text-base font-medium text-center px-4 leading-relaxed desc-text">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </StyledWrapper>
        </div>
      </div>

      {/* Background design accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl -ml-48 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl -mr-48 pointer-events-none"></div>
    </section>
  );
};

const StyledWrapper = styled.div`
  .glass-container {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 350px;
  }

  /* Prevent row wrapping on hover by keeping the container wide enough */
  @media (min-width: 1024px) {
    .glass-container {
        flex-wrap: nowrap;
    }
  }

  .glass-container .glass {
    position: relative;
    width: 250px;
    height: 320px;
    background: linear-gradient(135deg, rgba(242, 183, 172, 0.9) 0%, rgba(242, 183, 172, 0.5) 100%);
    border: 1px solid rgba(255, 255, 255, 0.4);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
    border-radius: 20px;
    margin: 0 -50px;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transform: rotate(calc(var(--r) * 1deg));
    cursor: pointer;
    overflow: hidden;
    z-index: 1;
  }
  
  /* Responsive margin adjustments for smaller screens */
  @media (max-width: 1024px) {
    .glass-container {
       flex-wrap: wrap;
       gap: 20px;
       justify-content: center;
       align-items: stretch;
    }
    .glass-container .glass {
        margin: 0;
        transform: rotate(0deg) !important;
        width: calc(50% - 20px);
        min-width: 280px;
        height: 280px;
    }
  }
  
  @media (max-width: 640px) {
    .glass-container .glass {
        width: calc(50% - 10px);
        min-width: unset;
        height: 240px;
        padding-bottom: 50px;
    }
    .glass-container .glass::before {
      height: 50px;
      font-size: 14px;
    }
    .icon-wrapper svg {
      width: 40px;
      height: 40px;
    }
  }

  /* Hover Effects - Restrict layout shifts to laptop only */
  @media (min-width: 1024px) {
    .glass-container:hover .glass {
      transform: rotate(0deg) translateY(-20px);
      margin: 0 20px;
      z-index: 2;
      box-shadow: 0 25px 45px rgba(242, 183, 172, 0.4);
      background: linear-gradient(135deg, rgba(242, 183, 172, 0.95) 0%, rgba(242, 183, 172, 0.7) 100%);
    }
    
    .glass-container .glass:hover {
      transform: rotate(0deg) translateY(-30px) scale(1.05);
      z-index: 10;
      box-shadow: 0 30px 50px rgba(242, 183, 172, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.8);
    }
  }

  /* Mobile/Tablet Hover Effects - No layout shifts */
  @media (max-width: 1023px) {
    .glass-container .glass:hover {
      transform: scale(1.02);
      z-index: 10;
      box-shadow: 0 15px 35px rgba(242, 183, 172, 0.4);
      background: linear-gradient(135deg, rgba(242, 183, 172, 0.95) 0%, rgba(242, 183, 172, 0.7) 100%);
    }

    /* Hide icons on mobile when card is opened (hovered/clicked) to show only text */
    .glass-container .glass:hover .icon-wrapper {
      transform: translateY(-50px) scale(0);
      opacity: 0;
      visibility: hidden;
      color: #000000;
      filter: none;
    }
  }

  /* Title / Footer area */
  .glass-container .glass::before {
    content: attr(data-text);
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 60px;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    justify-content: center;
    align-items: center;
    color: #ffffff;
    font-weight: 700;
    font-size: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.4);
    text-align: center;
    padding: 0 10px;
    transition: 0.3s;
    text-shadow: 0 0 10px rgba(255,255,255,0.5); /* blur effect */
  }
  
  .glass-container .glass:hover::before {
    background: rgba(255, 255, 255, 0.9);
    color: #000000;
    text-shadow: none;
  }

  /* Icon styling */
  .icon-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
    transition: 0.5s;
    color: #ffffff;
    transform: translateY(15px) scale(1);
    filter: drop-shadow(0 0 8px rgba(255,255,255,0.6)); /* blur effect */
  }
  
  .glass-container .glass:hover .icon-wrapper {
    transform: translateY(-15px) scale(1.1);
    color: #000000;
    filter: none;
  }

  /* Description content (hidden by default) */
  .glass-content {
    opacity: 0;
    transform: translateY(20px);
    transition: 0.5s;
    position: absolute;
    bottom: 70px;
    height: 0;
  }
  
  .desc-text {
      color: #000000;
  }

  .glass-container .glass:hover .glass-content {
    opacity: 1;
    transform: translateY(0);
    height: auto;
  }
`;

export default WhyChooseUs;
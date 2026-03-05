import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { PROCESS_STEPS } from '../constants';

const Process = () => {
  return (
    <section id="process" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">How It Works</h2>
          <h3 className="text-4xl font-bold text-slate-900 ">Your Journey to Recovery</h3>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[40%] left-0 w-full h-0.5 bg-slate-200 z-0 origin-left" />

          <div className="flex flex-wrap justify-center gap-8 relative z-10 w-full">
            {PROCESS_STEPS.map((step, index) => (
              <StyledWrapper key={index}>
                <div className="card">
                  <div className="img">
                    {step.icon}
                  </div>
                  <div className="textBox">
                    <p className="text head">{step.title}</p>
                    <span>Step {index + 1}</span>
                    <p className="text price desc">{step.description}</p>
                  </div>
                </div>
              </StyledWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StyledWrapper = styled.div`
  .card {
    width: 280px;
    height: 350px;
    background: #1e293b;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    transition: 0.2s ease-in-out;
    border: 2px solid #f2b7ac;
    position: relative;
    overflow: hidden;
  }

  .img {
    height: 30%;
    position: absolute;
    transition: 0.2s ease-in-out;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .img svg {
      width: 80px;
      height: 80px;
      color: #f2b7ac;
  }

  .textBox {
    opacity: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    transition: 0.2s ease-in-out;
    z-index: 2;
    padding: 0 20px;
    text-align: center;
  }

  .textBox > .text {
    font-weight: bold;
    margin: 0;
  }

  .textBox > .head {
    font-size: 22px;
    color: #f2b7ac;
  }

  .textBox > .desc {
    font-size: 16px;
    font-weight: normal;
    color: #e2e8f0;
    line-height: 1.5;
  }

  .textBox > span {
    font-size: 14px;
    color: #cbd5e1;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: bold;
  }

  .card:hover > .textBox {
    opacity: 1;
  }

  .card:hover > .img {
    height: 65%;
    filter: blur(7px);
    animation: anim 3s infinite;
  }

  @keyframes anim {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-20px);
    }
    100% {
      transform: translateY(0);
    }
  }

  .card:hover {
    transform: scale(1.04) rotate(-1deg);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
`;

export default Process;

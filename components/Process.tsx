import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { CheckCircle, ArrowRight, Calendar, Microscope, Activity, Heart, Leaf, Brain } from 'lucide-react';
import { useBooking } from './BookingContext';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};


const Process = () => {
  const { openBooking } = useBooking();
  return (
    <section id="process" className="relative overflow-hidden bg-white">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <div
        className="relative py-16 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518895312237-a9e23508077d?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/65 to-white" />
        {['🌸', '🌺', '🌼', '🌻', '🌹'].map((f, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl select-none pointer-events-none"
            style={{ left: `${8 + i * 18}%`, top: `${15 + (i % 2) * 30}%` }}
            animate={{ y: [0, -18, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            {f}
          </motion.div>
        ))}
        
      </div>

      


      {/* ── WHAT TO EXPECT ───────────────────────────────────── */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl relative group">
                <img
                  src="/shweta.png"
                  alt="Dr. Shweta Dubey"
                  className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <h2 className="text-slate-900 font-semibold tracking-wide uppercase mb-3">What to Expect</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-6">A Compassionate, Thorough Process</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Every step of our process is designed with you at the centre. We take the time to truly understand your unique health story before recommending any treatment — because lasting healing begins with deep listening.
              </p>
              <div className="space-y-4">
                {[
                  'In-person and online consultations available',
                  'Detailed case analysis before every prescription',
                  'Regular progress monitoring and plan adjustments',
                  'Family-friendly care for all age groups',
                  'Confidential and judgement-free sessions',
                ].map((point, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                    {point}
                  </motion.div>
                ))}
              </div>
              <button
                onClick={() => openBooking('Healing Journey', 'Consultation')}
                className="inline-flex items-center gap-2 mt-10 bg-gradient-to-r from-primary-500 to-rose-400 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow"
              >
                Start My Journey <ArrowRight size={18} />
              </button>
            </motion.div>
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
    background: #fb7185;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    transition: 0.2s ease-in-out;
    border: 2px solid #ffffff;
    position: relative;
    overflow: hidden;
  }

  @media (max-width: 768px) {
    .card {
      width: 100%;
      height: 240px;
      min-width: unset;
    }
    .img svg {
      width: 40px;
      height: 40px;
    }
    .textBox {
      gap: 8px;
    }
    .textBox > .head {
      font-size: 14px;
    }
    .textBox > .desc {
      font-size: 11px;
      line-height: 1.2;
    }
    .textBox > span {
      font-size: 9px;
    }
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
    color: #ffffff;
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
  .textBox > .text { font-weight: bold; margin: 0; }
  .textBox > .head { font-size: 22px; color: #ffffff; }
  .textBox > .desc { font-size: 16px; font-weight: normal; color: #f5f5f5; line-height: 1.5; }
  .textBox > span { font-size: 14px; color: #f0f0f0; text-transform: uppercase; letter-spacing: 1px; font-weight: bold; }
  .card:hover > .textBox { opacity: 1; }
  .card:hover > .img { height: 65%; filter: blur(7px); animation: anim 3s infinite; }
  @keyframes anim {
    0% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
    100% { transform: translateY(0); }
  }
  .card:hover { transform: scale(1.04) rotate(-1deg); box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }
`;

export default Process;

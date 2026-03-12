import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { PROCESS_STEPS } from '../constants';
import { CheckCircle, ArrowRight, Calendar, Microscope, Activity, Heart, Leaf, Brain } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const detailedSteps = [
  {
    icon: <Calendar className="w-8 h-8" />,
    step: '01',
    title: 'Initial Consultation',
    desc: 'Your journey begins with a detailed 60-minute consultation. Dr. Shweta listens deeply to your health history, emotional landscape, lifestyle patterns, and current symptoms to form a complete picture.',
    color: 'from-primary-400 to-blue-400',
  },
  {
    icon: <Microscope className="w-8 h-8" />,
    step: '02',
    title: 'Root Cause Analysis',
    desc: 'Using a combination of homeopathic case analysis, emotional conflict identification, and psychosomatic assessment, we uncover the underlying drivers — not just surface symptoms.',
    color: 'from-rose-400 to-pink-400',
  },
  {
    icon: <Activity className="w-8 h-8" />,
    step: '03',
    title: 'Personalised Treatment Plan',
    desc: 'A fully customised healing plan including homeopathic remedies, mind-conditioning exercises, dietary guidance, and lifestyle recommendations tailored uniquely to your constitution.',
    color: 'from-amber-400 to-orange-400',
  },
  {
    icon: <Brain className="w-8 h-8" />,
    step: '04',
    title: 'Mind-Body Integration',
    desc: 'Cognitive restructuring and NLP-based techniques are woven into your plan to repair negative thought loops, reduce stress, and rewire your brain toward healing.',
    color: 'from-violet-400 to-purple-400',
  },
  {
    icon: <Leaf className="w-8 h-8" />,
    step: '05',
    title: 'Holistic Follow-Up',
    desc: 'Regular follow-up sessions (in-person or online) track your progress, fine-tune remedies, and ensure your healing trajectory stays on course.',
    color: 'from-emerald-400 to-teal-400',
  },
  {
    icon: <Heart className="w-8 h-8" />,
    step: '06',
    title: 'Sustained Wellness',
    desc: 'Once your condition resolves, we transition to a preventive wellness plan — including epigenetic lifestyle guidance — to maintain vibrant long-term health.',
    color: 'from-primary-500 to-rose-400',
  },
];

const Process = () => {
  return (
    <section id="process" className="relative overflow-hidden bg-white">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <div
        className="relative py-28 bg-cover bg-center"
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
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-slate-900 font-semibold tracking-widest uppercase mb-3"
          >
            How It Works
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight"
          >
            Your Journey to Complete Recovery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="mt-6 text-lg text-slate-600 max-w-xl mx-auto"
          >
            A thoughtful, step-by-step healing process designed to identify root causes and restore your body's natural balance.
          </motion.p>
        </div>
      </div>

      {/* ── ORIGINAL STEP CARDS ──────────────────────────────── */}
      <div 
        className="py-20 overflow-hidden relative bg-cover bg-center"
        style={{
          backgroundImage: "url('/background.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-white/80" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-slate-900 font-semibold tracking-wide uppercase mb-3">The 4 Stages</h2>
            <h3 className="text-4xl font-bold text-slate-900">Your Recovery at a Glance</h3>
          </div>
          <div className="relative">
            <div className="flex flex-wrap justify-center gap-8 relative z-10 w-full">
              {PROCESS_STEPS.map((step, index) => (
                <StyledWrapper key={index}>
                  <div className="card">
                    <div className="img">{step.icon}</div>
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
      </div>

      {/* ── DETAILED STEPS ───────────────────────────────────── */}
      <div
        className="py-24 relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1490750967868-88df5691cc1c?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-slate-50/92" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-slate-900 font-semibold tracking-wide uppercase mb-3">Deep Dive</h2>
            <h3 className="text-4xl font-bold text-slate-900">Our 6-Step Healing Pathway</h3>
          </div>
          <motion.div
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {detailedSteps.map((s, i) => (
              <motion.div
                key={i} variants={fadeUp}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-28 h-28 rounded-full bg-gradient-to-br ${s.color} opacity-10 -mr-10 -mt-10`} />
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: '#fb7185', color: '#ffffff' }}>
                  {s.icon}
                </div>
                <span className="text-xs font-black tracking-widest" style={{ color: '#d99e93' }}>
                  STEP {s.step}
                </span>
                <h4 className="text-xl font-bold text-slate-900 mt-1 mb-3">{s.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── WHAT TO EXPECT ───────────────────────────────────── */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1620736775628-5a487fbc2e40?auto=format&fit=crop&w=900&q=80"
                  alt="Healing consultation"
                  className="w-full h-96 object-cover"
                />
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
              <motion.a
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                href="#appointment"
                className="inline-flex items-center gap-2 mt-10 bg-gradient-to-r from-primary-500 to-rose-400 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow"
              >
                Start My Journey <ArrowRight size={18} />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── FLOWER CTA BANNER ────────────────────────────────── */}
      <div className="py-20 bg-gradient-to-r from-primary-600 to-rose-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 text-7xl flex gap-10 items-center justify-center flex-wrap pointer-events-none select-none">
          {['🌸', '🌺', '🌼', '🌹', '🌻'].map((f, i) => <span key={i}>{f}</span>)}
        </div>
        <div className="container mx-auto px-4 text-center text-white relative z-10">
          <motion.h3
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Healing Is a Journey — Let's Walk It Together
          </motion.h3>
          <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
            Book your first consultation today and experience the difference of truly personalised, root-cause healing.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            href="#appointment"
            className="inline-block bg-white text-primary-600 font-bold py-4 px-10 rounded-full shadow-lg text-lg hover:bg-primary-50 transition-colors"
          >
            Book Appointment
          </motion.a>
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

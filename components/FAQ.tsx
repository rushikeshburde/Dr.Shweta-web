import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ = () => {
 const [activeIndex, setActiveIndex] = useState<number | null>(0);

 const toggle = (index: number) => {
 setActiveIndex(activeIndex === index ? null : index);
 };

 return (
 <section className="py-20 bg-white ">
 <div className="container mx-auto px-4 max-w-3xl">
 <div className="text-center mb-12">
 <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">FAQ</h2>
 <h3 className="text-3xl font-bold text-slate-900 ">Common Questions</h3>
 </div>

 <div className="space-y-4">
 {FAQS.map((faq, index) => (
 <div 
 key={index} 
 className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 "
 >
 <button
 onClick={() => toggle(index)}
 className="flex items-center justify-between w-full p-6 text-left focus:outline-none"
 >
 <span className="text-lg font-medium text-slate-900 ">{faq.question}</span>
 <span className={`p-1 rounded-full bg-primary-100 text-primary-600 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}>
 {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
 </span>
 </button>
 <AnimatePresence>
 {activeIndex === index && (
 <motion.div
 initial={{ height: 0, opacity: 0 }}
 animate={{ height: 'auto', opacity: 1 }}
 exit={{ height: 0, opacity: 0 }}
 className="overflow-hidden"
 >
 <div className="p-6 pt-0 text-slate-600 ">
 {faq.answer}
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
};

export default FAQ;

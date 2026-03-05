import React from 'react';
import { motion } from 'framer-motion';
import { DOCTORS } from '../constants';
import { Linkedin, Twitter, Facebook, Plus } from 'lucide-react';

const Team = () => {
  return (
    <>
      <section id="team" className="py-20 bg-slate-50 border-t border-slate-100 ">
        <div className="container mx-auto px-4">
          {/* <div className="text-center mb-16">
 <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Our Experts</h2>
 <h3 className="text-4xl font-bold text-slate-900 ">Meet Our Specialists</h3>
 <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
 Our team of highly qualified doctors and specialists are dedicated to providing the best possible care for you and your family.
 </p>
 </div> */}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DOCTORS.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden aspect-[3/4]">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay with Social Icons */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex gap-4 justify-center mb-2">
                        <a href="#" className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-primary-600 transition-colors">
                          <Twitter size={18} />
                        </a>
                        <a href="#" className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-primary-600 transition-colors">
                          <Linkedin size={18} />
                        </a>
                        <a href="#" className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-primary-600 transition-colors">
                          <Facebook size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold text-slate-900 mb-1">{doctor.name}</h4>
                  <p className="text-primary-500 font-medium text-sm mb-2">{doctor.role}</p>
                  <span className="inline-block px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs">
                    {doctor.department}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* <div className="mt-12 text-center">
 <button className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
 View All Specialists <Plus size={20} />
 </button>
 </div> */}
        </div>
      </section>
    </>
  );
};

export default Team;
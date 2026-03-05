import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import { Calendar, Clock, User, Phone, Mail, MessageSquare } from 'lucide-react';

const Appointment = () => {
    const [formState, setFormState] = useState({
        name: '',
        phone: '',
        email: '',
        date: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submit
        alert('Appointment request submitted! We will contact you shortly.');
    };

    return (
        <section id="appointment" className="py-20 bg-blue-900 relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/formb.jpg")' }}>
            {/* Background patterns */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl -ml-20 -mb-20" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <div className="text-white">
                        <h2 className="text-white/80 font-semibold tracking-wide uppercase mb-3">Book Appointment</h2>
                        <h3 className="text-4xl md:text-5xl font-bold mb-6">Ready to prioritize your health?</h3>
                        <p className="text-white/80 text-lg mb-8 max-w-lg">
                            Schedule a consultation with our experts today. We provide flexible timings to suit your schedule.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-sm text-white/60">Call Us 24/7</div>
                                    <div className="text-xl font-bold">+1 (555) 123-4567</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-sm text-white/60">Email Us</div>
                                    <div className="text-xl font-bold">contact@luminaclinic.com</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl p-8 shadow-2xl"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <h4 className="text-2xl font-bold text-slate-900 mb-6">Request Appointment</h4>

                            <div className="grid md:grid-cols-2 gap-6">
                                <InputGroup icon={<User size={18} />} placeholder="Full Name" name="name" value={formState.name} onChange={handleChange} />
                                <InputGroup icon={<Phone size={18} />} placeholder="Phone Number" name="phone" value={formState.phone} onChange={handleChange} type="tel" />
                            </div>
                            <InputGroup icon={<Mail size={18} />} placeholder="Email Address" name="email" value={formState.email} onChange={handleChange} type="email" />
                            <InputGroup icon={<Calendar size={18} />} placeholder="Preferred Date" name="date" value={formState.date} onChange={handleChange} type="date" />

                            <div className="relative">
                                <div className="absolute top-3 left-3 text-slate-400">
                                    <MessageSquare size={18} />
                                </div>
                                <textarea
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    placeholder="Describe your problem (Optional)"
                                    rows={3}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all resize-none"
                                />
                            </div>

                            <Button className="w-full justify-center text-lg shadow-xl shadow-primary-500/20">Submit Request</Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const InputGroup = ({ icon, ...props }: any) => (
    <div className="relative">
        <div className="absolute top-1/2 -translate-y-1/2 left-3 text-slate-400 pointer-events-none">
            {icon}
        </div>
        <input
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all "
            {...props}
        />
    </div>
);

export default Appointment;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, MessageSquare, CheckCircle, Calendar, CreditCard, Clock } from 'lucide-react';
import { useBooking } from './BookingContext';
import Button from './ui/Button';

const BookingModal = () => {
    const { isOpen, selectedPlan, closeBooking } = useBooking();
    const [formData, setFormData] = useState({ name: '', age: '', mobile: '', complaint: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSuccess(true);
        // Reset form after delay
        setTimeout(() => {
            setIsSuccess(false);
            setFormData({ name: '', age: '', mobile: '', complaint: '' });
            closeBooking();
        }, 3000);
    };

    if (!isOpen && !isSuccess) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[1050] flex items-center justify-center p-4 pt-16">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeBooking}
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20"
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeBooking}
                            className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors z-20"
                        >
                            <X size={20} />
                        </button>

                        {!isSuccess ? (
                            <div className="p-8 md:p-10">
                                {/* Header */}
                                <div className="mb-8">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 rounded-full text-primary-600 text-xs font-bold uppercase tracking-wider mb-4">
                                        <Calendar size={14} />
                                        <span>Confirm Your Health Journey</span>
                                    </div>
                                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Book Your Session</h2>
                                    <p className="text-slate-500">Fill in the details below to secure your appointment.</p>
                                </div>

                                {/* Selected Plan Summary */}
                                {selectedPlan && (
                                    <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-rose-50 border border-primary-100 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-1">Selected Plan</p>
                                            <h4 className="text-lg font-bold text-slate-900">{selectedPlan.name}</h4>
                                        </div>
                                        <div className="text-right text-primary-700 font-extrabold text-xl">
                                            {selectedPlan.price}
                                        </div>
                                    </div>
                                )}

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Full Name *</label>
                                            <div className="relative">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                                    <User size={18} />
                                                </div>
                                                <input
                                                    required
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="e.g. Saneeta Vhora"
                                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Age *</label>
                                            <input
                                                required
                                                type="number"
                                                name="age"
                                                value={formData.age}
                                                onChange={handleChange}
                                                placeholder="e.g. 32"
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Mobile Number *</label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                                <Phone size={18} />
                                            </div>
                                            <input
                                                required
                                                type="tel"
                                                name="mobile"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                placeholder="e.g. +91 98765 43210"
                                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Current Complaints *</label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-4 text-slate-400">
                                                <MessageSquare size={18} />
                                            </div>
                                            <textarea
                                                required
                                                name="complaint"
                                                value={formData.complaint}
                                                onChange={handleChange}
                                                placeholder="Briefly describe your symptoms..."
                                                rows={3}
                                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400 resize-none"
                                            />
                                        </div>
                                    </div>

                                    <Button 
                                        type="submit" 
                                        className="w-full justify-center py-4 text-lg shadow-xl shadow-primary-500/20 mt-4"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Confirming...' : 'Complete Booking'}
                                    </Button>

                                    <p className="text-center text-xs text-slate-400 mt-4">
                                        By booking, you agree to our privacy policy and patient confidentiality.
                                    </p>
                                </form>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <CheckCircle size={40} className="text-green-500" />
                                </motion.div>
                                <h2 className="text-3xl font-bold text-slate-900 mb-2">Request Received!</h2>
                                <p className="text-slate-500 mb-8">
                                    Thank you, <span className="font-bold text-slate-900">{formData.name}</span>. 
                                    We'll reach out on your mobile number to confirm the slot.
                                </p>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-slate-600 justify-center text-sm font-medium">
                                        <Clock size={16} className="text-primary-500" />
                                        <span>Confirmation within 2 hours</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600 justify-center text-sm font-medium">
                                        <CreditCard size={16} className="text-primary-500" />
                                        <span>Payment details sent via WhatsApp</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default BookingModal;

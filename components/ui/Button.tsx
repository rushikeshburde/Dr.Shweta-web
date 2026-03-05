import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', children, icon, className = '', ...props }) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variants = {
        primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-slate-900 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105 hover:from-primary-600 hover:to-primary-700',
        secondary: 'bg-white text-slate-800 shadow-lg shadow-slate-200/50 hover:bg-slate-50 hover:scale-105 ',
        outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 ',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
            {icon && <span className="ml-2">{icon}</span>}
        </motion.button>
    );
};

export default Button;

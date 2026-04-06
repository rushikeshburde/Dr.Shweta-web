import React, { createContext, useContext, useState, ReactNode } from 'react';

interface BookingPlan {
    name: string;
    price: string;
}

interface BookingContextType {
    isOpen: boolean;
    selectedPlan: BookingPlan | null;
    openBooking: (name: string, price: string) => void;
    closeBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<BookingPlan | null>(null);

    const openBooking = (name: string, price: string) => {
        setSelectedPlan({ name, price });
        setIsOpen(true);
    };

    const closeBooking = () => {
        setIsOpen(false);
        // We keep the plan for a moment for the fade-out effect
        setTimeout(() => setSelectedPlan(null), 300);
    };

    return (
        <BookingContext.Provider value={{ isOpen, selectedPlan, openBooking, closeBooking }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
};

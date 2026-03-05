import React from 'react';
import styled from 'styled-components';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: React.ReactNode;
}

const BookAppointmentButton: React.FC<ButtonProps> = ({ children, className, ...props }) => {
    return (
        <StyledWrapper className={className}>
            <button {...props}>
                {children || 'Book Appointment'}
            </button>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  button {
    position: relative;
    padding: 15px 45px;
    background: #fec195;
    font-size: 17px;
    font-weight: 500;
    color: #181818;
    cursor: pointer;
    border: 1px solid #fec195;
    border-radius: 8px;
    filter: drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.2));
  }

  button:hover {
    border: 1px solid #f3b182;
    background: linear-gradient(
      85deg,
      #fec195,
      #fcc196,
      #fabd92,
      #fac097,
      #fac39c
    );
    animation: wind 2s ease-in-out infinite;
  }

  @keyframes wind {
    0% {
      background-position: 0% 50%;
    }

    0% {
      background-position: 50% 100%;
    }

    0% {
      background-position: 0% 50%;
    }
  }

`;

export default BookAppointmentButton;

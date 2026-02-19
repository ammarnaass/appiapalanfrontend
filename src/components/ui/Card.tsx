import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    isGlass?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className, isGlass = true, ...props }) => {
    return (
        <div
            className={cn(
                'rounded-3xl border border-white/10 bg-[#0f172a] p-6 shadow-2xl transition-all duration-300',
                isGlass && 'glass-dark',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;

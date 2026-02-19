import React from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className="w-full space-y-1">
                {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
                <input
                    ref={ref}
                    className={cn(
                        'flex w-full rounded-lg border border-gray-200 bg-white/50 px-4 py-2 text-sm transition-all focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-800 dark:bg-gray-900/50',
                        error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
                        className
                    )}
                    {...props}
                />
                {error && <p className="text-xs text-red-500">{error}</p>}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;

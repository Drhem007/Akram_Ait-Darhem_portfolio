import { ButtonHTMLAttributes, FC } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
}

export const Button: FC<ButtonProps> = ({
    className,
    variant = "primary",
    size = "md",
    ...props
}) => {
    const baseStyles =
        "inline-flex items-center justify-center rounded-none font-semibold uppercase tracking-wide transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary:
            "bg-navy text-white hover:bg-navy-hover hover:opacity-90 active:scale-95",
        outline:
            "bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white",
        ghost: "bg-transparent text-navy hover:bg-navy/10",
    };

    const sizes = {
        sm: "h-9 px-4 text-xs",
        md: "h-12 px-8 text-sm",
        lg: "h-14 px-10 text-base",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        />
    );
};

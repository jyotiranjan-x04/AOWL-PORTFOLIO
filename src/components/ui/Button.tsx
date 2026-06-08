import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "default", ...props }, ref) => {
    let variantStyles = "";
    if (variant === "primary") variantStyles = "bg-brand-yellow text-brand-black border-[3px] border-brand-black hover:bg-brand-black hover:text-brand-yellow shadow-[4px_4px_0px_0px_#0A0A0A] hover:shadow-none hover:translate-y-1 hover:translate-x-1";
    if (variant === "secondary") variantStyles = "bg-brand-white text-brand-black border-[3px] border-brand-black hover:bg-brand-gray-light shadow-[4px_4px_0px_0px_#0A0A0A] hover:shadow-none hover:translate-y-1 hover:translate-x-1";
    if (variant === "ghost") variantStyles = "bg-transparent text-brand-black hover:bg-brand-gray-light";

    let sizeStyles = "";
    if (size === "default") sizeStyles = "h-14 px-8 py-2 text-base";
    if (size === "sm") sizeStyles = "h-10 px-6 text-sm";
    if (size === "lg") sizeStyles = "h-16 px-10 text-lg";

    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap font-sans font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-black disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest";

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
        suppressHydrationWarning
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

import React from "react";

interface ComicPanelProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  variant?: "default" | "highlight" | "dark";
}

export function ComicPanel({ children, title, className = "", variant = "default" }: ComicPanelProps) {
  let variantStyles = "bg-brand-white text-brand-black border-brand-black";
  
  if (variant === "highlight") {
    variantStyles = "bg-brand-yellow text-brand-black border-brand-black";
  } else if (variant === "dark") {
    variantStyles = "bg-brand-black text-brand-white border-brand-yellow";
  }

  return (
    <div className={`relative border-[3px] shadow-[8px_8px_0px_0px_#0A0A0A] overflow-hidden ${variantStyles} ${className}`}>
      {title && (
        <div className={`border-b-[3px] px-4 py-2 font-display font-bold uppercase tracking-wider ${
          variant === "dark" ? "border-brand-yellow bg-brand-black" : "border-brand-black bg-brand-white"
        }`}>
          {title}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}

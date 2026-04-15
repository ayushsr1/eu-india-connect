import React from "react";

export default function Button({ 
  children, 
  variant = "primary", 
  size = "md",
  className = "", 
  ...props 
}) {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-gov";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-blue-700",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    outline: "border border-primary text-primary hover:bg-primary hover:text-white",
    ghost: "text-gray-700 hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const combinedClassName = `${baseStyle} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  return (
    <button 
      className={combinedClassName} 
      {...props}
    >
      {children}
    </button>
  );
}
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "font-button font-semibold rounded-lg transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-cyber-red/50";

  const variants = {
    primary:
      "bg-cyber-red text-holographic hover:bg-[#FF4444] hover:shadow-[0_0_30px_rgba(255,31,31,0.4)] hover:scale-105 active:bg-[#CC1F1F] active:scale-98 border border-cyber-red/30",
    secondary:
      "bg-transparent text-cyber-red border-2 border-cyber-red hover:bg-cyber-red/10 hover:border-[#FF4444] hover:text-[#FF4444] hover:scale-105",
    tertiary:
      "bg-transparent text-holographic hover:text-cyber-red hover:underline",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-button",
    lg: "px-8 py-4 text-button",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

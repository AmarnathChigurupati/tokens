import { cn } from "@/lib/utils";
import React from "react";
import { Loader2 } from "lucide-react";

interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  glow?: boolean;
}

export function CyberButton({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  glow = false,
  children, 
  ...props 
}: CyberButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center font-display uppercase tracking-wider font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed clip-diagonal";
  
  const variants = {
    primary: "bg-primary text-black hover:bg-white hover:text-primary hover:shadow-[0_0_20px_rgba(34,211,238,0.6)]",
    secondary: "bg-secondary text-white hover:bg-white hover:text-secondary hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]",
    outline: "bg-transparent border border-primary text-primary hover:bg-primary/10",
    ghost: "bg-transparent text-primary/80 hover:text-primary hover:bg-primary/5",
  };

  const sizes = {
    sm: "px-4 py-1 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-10 py-4 text-lg",
  };

  const glowStyle = glow ? "shadow-[0_0_15px_rgba(34,211,238,0.4)]" : "";

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], glowStyle, className)}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
      
      {/* Decorative corner accents for sci-fi look */}
      {variant !== 'ghost' && (
        <>
          <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/40" />
          <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/40" />
        </>
      )}
    </button>
  );
}

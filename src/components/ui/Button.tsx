import { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "outline" | "outline-light";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<string, string> = {
  primary: "bg-[#c9a84c] text-white hover:bg-[#b8963f]",
  secondary: "bg-[#0a2540] text-white hover:bg-[#0d3158]",
  outline: "bg-transparent border-2 border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-white",
  "outline-light": "bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0a2540]",
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
}: ButtonProps) {
  const classes = `inline-block uppercase tracking-wider font-semibold rounded-sm transition-colors duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}

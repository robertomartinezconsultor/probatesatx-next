import { ReactNode } from "react";
import Link from "next/link";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
}

export default function Card({ children, className = "", href }: CardProps) {
  const classes = `relative bg-white border border-gray-200 rounded-xl p-6 transition-shadow duration-300 hover:shadow-lg before:absolute before:top-0 before:left-0 before:h-1 before:w-0 before:bg-[#c9a84c] before:rounded-t-xl before:transition-all before:duration-300 hover:before:w-full ${className}`;

  if (href) {
    return (
      <Link href={href} className={`block ${classes}`}>
        {children}
      </Link>
    );
  }

  return <div className={classes}>{children}</div>;
}

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className = '', hoverable = false }: CardProps) {
  return (
    <div
      className={`bg-eco-surface border border-eco-border rounded-2xl shadow-card ${
        hoverable
          ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

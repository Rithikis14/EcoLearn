import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { PageTransition } from './PageTransition';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function Layout({ children, className = '' }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-eco-canvas text-eco-ink">
      <Navbar />
      <main className={`flex-1 ${className}`}>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { FloatingEmojis } from './floating-emojis';

type MainLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export const MainLayout = ({ title, subtitle, children }: MainLayoutProps) => (
  <div className="relative min-h-dvh overflow-x-hidden bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500">
    <FloatingEmojis />
    <main className="relative mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center gap-8 px-4 py-10">
      <header className="text-center text-white">
        <motion.h1
          className="text-4xl font-extrabold tracking-tight drop-shadow-lg sm:text-6xl"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <p className="mt-2 text-lg font-semibold text-white/85">{subtitle}</p>
        )}
      </header>
      {children}
    </main>
  </div>
);

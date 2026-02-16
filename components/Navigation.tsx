'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/arena', label: 'Arena', icon: '⚔️' },
    { href: '/challenges', label: 'Challenges', icon: '🎯' },
    { href: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
  ];

  return (
    <nav className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl">⚔️</div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
                Prompt Colosseum
              </h1>
              <p className="text-xs text-gray-400">Battle of the Prompters</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 rounded-lg transition-colors"
                >
                  <div className={`flex items-center gap-2 ${
                    isActive ? 'text-neon-cyan' : 'text-gray-400 hover:text-white'
                  }`}>
                    <span>{link.icon}</span>
                    <span className="hidden sm:inline font-medium">{link.label}</span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-neon-purple/20 border border-neon-purple rounded-lg"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* User Profile Placeholder */}
          <Link
            href="/profile/PromptMaster"
            className="px-4 py-2 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg font-bold text-white hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
          >
            Profile
          </Link>
        </div>
      </div>
    </nav>
  );
}

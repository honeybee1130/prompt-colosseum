'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Challenge } from '@/lib/mockData';

interface ChallengeCardProps {
  challenge: Challenge;
  index?: number;
}

const typeColors = {
  CODE: 'from-blue-600 to-blue-800',
  CREATIVE: 'from-purple-600 to-purple-800',
  EXTRACTION: 'from-green-600 to-green-800',
  SPEED: 'from-orange-600 to-orange-800',
  EFFICIENCY: 'from-cyan-600 to-cyan-800',
};

const typeIcons = {
  CODE: '💻',
  CREATIVE: '🎨',
  EXTRACTION: '📊',
  SPEED: '⚡',
  EFFICIENCY: '💎',
};

const difficultyColors = {
  Easy: 'text-green-400',
  Medium: 'text-yellow-400',
  Hard: 'text-orange-400',
  Expert: 'text-red-400',
};

export default function ChallengeCard({ challenge, index = 0 }: ChallengeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-lg border border-gray-700 hover:border-neon-purple transition-all duration-300"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${typeColors[challenge.type]} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
      
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{typeIcons[challenge.type]}</span>
            <div>
              <span className="text-xs font-bold text-neon-cyan uppercase tracking-wider">
                {challenge.type}
              </span>
              <h3 className="text-xl font-bold text-white mt-1">{challenge.title}</h3>
            </div>
          </div>
          <span className={`text-sm font-bold ${difficultyColors[challenge.difficulty]}`}>
            {challenge.difficulty}
          </span>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {challenge.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <span>⏱️</span>
              <span>{challenge.timeLimit}s</span>
            </div>
            {challenge.testCases && (
              <div className="flex items-center gap-1">
                <span>✓</span>
                <span>{challenge.testCases} tests</span>
              </div>
            )}
          </div>
          
          <Link
            href="/arena"
            className="px-4 py-2 bg-gradient-to-r from-neon-purple to-neon-cyan rounded font-bold text-white hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
          >
            Challenge
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

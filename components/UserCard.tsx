'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { modelColors } from '@/lib/mockData';
import type { User } from '@/lib/mockData';

interface UserCardProps {
  user: User & { rank?: number; winRate?: string };
  index?: number;
}

export default function UserCard({ user, index = 0 }: UserCardProps) {
  const getRankColor = (rank?: number) => {
    if (!rank) return 'text-gray-400';
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-gray-400';
  };

  const getRankIcon = (rank?: number) => {
    if (rank === 1) return '👑';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-lg p-4 hover:border-neon-purple transition-all duration-300"
    >
      <Link href={`/profile/${user.username}`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {user.rank && (
              <div className={`text-2xl font-bold ${getRankColor(user.rank)}`}>
                {getRankIcon(user.rank)}
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-white hover:text-neon-cyan transition-colors">
                {user.username}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{ 
                    backgroundColor: modelColors[user.favoriteModel] + '20',
                    color: modelColors[user.favoriteModel]
                  }}
                >
                  {user.favoriteModel}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-neon-purple">{user.elo}</div>
            <div className="text-xs text-gray-400">ELO</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-green-400 font-bold">{user.wins}</div>
            <div className="text-xs text-gray-400">Wins</div>
          </div>
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-red-400 font-bold">{user.losses}</div>
            <div className="text-xs text-gray-400">Losses</div>
          </div>
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-neon-cyan font-bold">{user.winRate || (user.totalMatches > 0 ? ((user.wins / user.totalMatches) * 100).toFixed(1) : '0.0')}%</div>
            <div className="text-xs text-gray-400">Win Rate</div>
          </div>
        </div>

        {user.currentStreak > 0 && (
          <div className="mt-3 flex items-center justify-center gap-1 text-orange-400 text-sm">
            <span>🔥</span>
            <span className="font-bold">{user.currentStreak} Win Streak</span>
          </div>
        )}

        {user.badges.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1 text-xs">
            {user.badges.slice(0, 3).map((badge, i) => (
              <span key={i} className="bg-gray-700/50 px-2 py-1 rounded">
                {badge}
              </span>
            ))}
          </div>
        )}
      </Link>
    </motion.div>
  );
}

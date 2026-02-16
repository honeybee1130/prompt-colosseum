'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import UserCard from '@/components/UserCard';
import { getLeaderboard } from '@/lib/mockData';

type SortOption = 'elo' | 'wins' | 'winRate';
type TimeFilter = 'all-time' | 'monthly' | 'weekly';

export default function Leaderboard() {
  const [sortBy, setSortBy] = useState<SortOption>('elo');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all-time');

  const leaderboard = getLeaderboard(sortBy);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
            🏆 LEADERBOARD
          </h1>
          <p className="text-xl text-gray-400">
            The elite prompt engineers of the Colosseum
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          {/* Time Filter */}
          <div className="flex justify-center gap-2 flex-wrap">
            {(['all-time', 'monthly', 'weekly'] as TimeFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`px-6 py-2 rounded-lg font-bold transition-all capitalize ${
                  timeFilter === filter
                    ? 'bg-neon-purple text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {filter.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Sort Options */}
          <div className="flex justify-center gap-2 flex-wrap">
            {([
              { value: 'elo', label: '⚡ ELO Rating' },
              { value: 'wins', label: '🏅 Total Wins' },
              { value: 'winRate', label: '📊 Win Rate' },
            ] as { value: SortOption; label: string }[]).map((option) => (
              <button
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${
                  sortBy === option.value
                    ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white shadow-lg shadow-neon-purple/50'
                    : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            {/* 2nd Place */}
            {leaderboard[1] && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="order-1 md:order-none"
              >
                <div className="bg-gradient-to-b from-gray-300/20 to-transparent border-2 border-gray-300 rounded-t-lg p-6 text-center">
                  <div className="text-6xl mb-2">🥈</div>
                  <div className="text-3xl font-black text-gray-300">#2</div>
                </div>
                <UserCard user={leaderboard[1]} />
              </motion.div>
            )}

            {/* 1st Place */}
            {leaderboard[0] && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="order-0 md:order-none"
              >
                <div className="bg-gradient-to-b from-yellow-400/30 to-transparent border-2 border-yellow-400 rounded-t-lg p-8 text-center relative">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="text-8xl animate-bounce">👑</div>
                  </div>
                  <div className="text-7xl mb-2 mt-8">🏆</div>
                  <div className="text-4xl font-black text-yellow-400">#1</div>
                  <div className="text-sm text-gray-400 mt-2">CHAMPION</div>
                </div>
                <UserCard user={leaderboard[0]} />
              </motion.div>
            )}

            {/* 3rd Place */}
            {leaderboard[2] && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="order-2 md:order-none"
              >
                <div className="bg-gradient-to-b from-orange-400/20 to-transparent border-2 border-orange-400 rounded-t-lg p-6 text-center">
                  <div className="text-6xl mb-2">🥉</div>
                  <div className="text-3xl font-black text-orange-400">#3</div>
                </div>
                <UserCard user={leaderboard[2]} />
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Rest of Leaderboard */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">All Rankings</h2>
          <div className="space-y-4">
            {leaderboard.slice(3).map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.05 }}
              >
                <UserCard user={user} index={index + 3} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-purple">{leaderboard[0].elo}</div>
            <div className="text-sm text-gray-400 mt-1">Highest ELO</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-cyan">
              {Math.max(...leaderboard.map(u => u.currentStreak))}
            </div>
            <div className="text-sm text-gray-400 mt-1">Longest Streak</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-purple">
              {leaderboard.reduce((sum, u) => sum + u.totalMatches, 0)}
            </div>
            <div className="text-sm text-gray-400 mt-1">Total Battles</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-cyan">{leaderboard.length}</div>
            <div className="text-sm text-gray-400 mt-1">Active Players</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

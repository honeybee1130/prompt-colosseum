'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import MatchCard from '@/components/MatchCard';
import { getUserStats, getLeaderboard, modelColors } from '@/lib/mockData';

export default function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const userStats = getUserStats(username);
  const leaderboard = getLeaderboard();
  const userRank = leaderboard.find(u => u.username === username)?.rank || 0;

  if (!userStats) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-6xl mb-4">🤷</div>
          <h1 className="text-3xl font-bold text-white mb-4">User Not Found</h1>
          <Link href="/leaderboard" className="text-neon-cyan hover:text-neon-purple">
            ← Back to Leaderboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link
          href="/leaderboard"
          className="inline-flex items-center gap-2 text-neon-cyan hover:text-neon-purple mb-8 transition-colors"
        >
          <span>←</span>
          <span>Back to Leaderboard</span>
        </Link>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-gray-700 rounded-lg p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center text-4xl font-black text-white">
                {username.substring(0, 2).toUpperCase()}
              </div>

              {/* User Info */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-black text-white">{username}</h1>
                  {userRank <= 3 && (
                    <span className="text-3xl">
                      {userRank === 1 ? '👑' : userRank === 2 ? '🥈' : '🥉'}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-sm text-gray-400">Rank #{userRank}</div>
                  <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                  <div
                    className="text-sm px-3 py-1 rounded"
                    style={{
                      backgroundColor: modelColors[userStats.favoriteModel] + '20',
                      color: modelColors[userStats.favoriteModel]
                    }}
                  >
                    Favorite: {userStats.favoriteModel}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {userStats.badges.map((badge, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-700/50 px-3 py-1 rounded-full"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ELO */}
            <div className="text-center bg-gray-900 border border-neon-purple rounded-lg p-6">
              <div className="text-5xl font-black text-neon-purple mb-1">
                {userStats.elo}
              </div>
              <div className="text-sm text-gray-400">ELO Rating</div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-center">
            <div className="text-4xl font-black text-green-400 mb-2">{userStats.wins}</div>
            <div className="text-sm text-gray-400">Wins</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-center">
            <div className="text-4xl font-black text-red-400 mb-2">{userStats.losses}</div>
            <div className="text-sm text-gray-400">Losses</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-center">
            <div className="text-4xl font-black text-neon-cyan mb-2">{userStats.winRate}%</div>
            <div className="text-sm text-gray-400">Win Rate</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-center">
            <div className="text-4xl font-black text-orange-400 mb-2">
              {userStats.currentStreak > 0 ? `🔥 ${userStats.currentStreak}` : '0'}
            </div>
            <div className="text-sm text-gray-400">Current Streak</div>
          </div>
        </motion.div>

        {/* Additional Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          {/* Best Challenge Type */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">Performance</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Best Challenge Type</span>
                <span className="text-neon-purple font-bold">{userStats.bestChallengeType}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Total Matches</span>
                <span className="text-white font-bold">{userStats.totalMatches}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Member Since</span>
                <span className="text-white font-bold">
                  {new Date(userStats.joinedDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">Achievements</h3>
            <div className="space-y-2">
              {userStats.badges.length > 0 ? (
                userStats.badges.map((badge, i) => (
                  <div
                    key={i}
                    className="bg-gray-800 rounded-lg p-3 flex items-center gap-3"
                  >
                    <span className="text-2xl">{badge.split(' ')[0]}</span>
                    <span className="text-white">{badge.substring(badge.indexOf(' ') + 1)}</span>
                  </div>
                ))
              ) : (
                <div className="text-gray-500 text-center py-4">
                  No badges yet. Keep battling!
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Recent Matches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Recent Matches</h2>
          {userStats.recentMatches && userStats.recentMatches.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {userStats.recentMatches.map((match, i) => (
                <MatchCard key={match.id} match={match} index={i} />
              ))}
            </div>
          ) : (
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-12 text-center">
              <div className="text-6xl mb-4">⚔️</div>
              <div className="text-xl text-gray-400 mb-4">No matches yet</div>
              <Link
                href="/arena"
                className="inline-block px-6 py-3 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg font-bold text-white hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
              >
                Enter the Arena
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { matches, challenges, modelColors } from '@/lib/mockData';

export default function ReplayPage({ params }: { params: Promise<{ matchId: string }> }) {
  const { matchId } = use(params);
  const match = matches.find(m => m.id === matchId);
  const challenge = match ? challenges.find(c => c.id === match.challengeId) : null;

  if (!match || !challenge) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-6xl mb-4">🤷</div>
          <h1 className="text-3xl font-bold text-white mb-4">Match Not Found</h1>
          <Link href="/" className="text-neon-cyan hover:text-neon-purple">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-neon-cyan hover:text-neon-purple mb-8 transition-colors"
        >
          <span>←</span>
          <span>Back to Home</span>
        </Link>

        {/* Match Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-gray-400 text-sm">
            {formatTime(match.timestamp)}
          </div>
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
            ⚔️ BATTLE REPLAY
          </h1>
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <span>👁️</span>
            <span>{match.spectators} spectators watched this battle</span>
          </div>
        </motion.div>

        {/* Challenge Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-900 border border-gray-700 rounded-lg p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-bold text-neon-purple uppercase">{challenge.type}</span>
              <h2 className="text-2xl font-bold text-white mt-1">{challenge.title}</h2>
            </div>
            <span className="text-sm font-bold text-yellow-400">{challenge.difficulty}</span>
          </div>
          <p className="text-gray-300">{challenge.description}</p>
        </motion.div>

        {/* Battle Result */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"
        >
          {/* Player 1 */}
          <div className={`rounded-lg border-2 overflow-hidden ${
            match.winner === match.player1
              ? 'border-green-500 bg-green-900/10'
              : 'border-gray-700 bg-gray-900'
          }`}>
            <div className="bg-gray-800/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {match.winner === match.player1 && (
                  <span className="text-3xl">👑</span>
                )}
                <div>
                  <Link
                    href={`/profile/${match.player1}`}
                    className="text-xl font-bold text-white hover:text-neon-cyan transition-colors"
                  >
                    {match.player1}
                  </Link>
                  <div
                    className="text-xs px-2 py-0.5 rounded inline-block mt-1"
                    style={{
                      backgroundColor: modelColors[match.player1Model] + '20',
                      color: modelColors[match.player1Model]
                    }}
                  >
                    {match.player1Model}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-white">{match.player1Score}</div>
                <div className="text-xs text-gray-400">{match.player1Time}s</div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-3">
                <div className="text-xs text-gray-400 mb-2">Prompt Used:</div>
                <div className="bg-gray-800 rounded-lg p-4 text-sm text-white font-mono">
                  {match.player1Prompt}
                </div>
              </div>

              {match.winner === match.player1 && (
                <div className="mt-4 bg-green-900/20 border border-green-500/30 rounded-lg p-3 text-center">
                  <div className="text-green-400 font-bold">🏆 WINNER</div>
                  <div className="text-xs text-gray-400 mt-1">+{Math.abs(match.player1Score - match.player2Score)} ELO</div>
                </div>
              )}
            </div>
          </div>

          {/* Player 2 */}
          <div className={`rounded-lg border-2 overflow-hidden ${
            match.winner === match.player2
              ? 'border-green-500 bg-green-900/10'
              : 'border-gray-700 bg-gray-900'
          }`}>
            <div className="bg-gray-800/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {match.winner === match.player2 && (
                  <span className="text-3xl">👑</span>
                )}
                <div>
                  <Link
                    href={`/profile/${match.player2}`}
                    className="text-xl font-bold text-white hover:text-neon-cyan transition-colors"
                  >
                    {match.player2}
                  </Link>
                  <div
                    className="text-xs px-2 py-0.5 rounded inline-block mt-1"
                    style={{
                      backgroundColor: modelColors[match.player2Model] + '20',
                      color: modelColors[match.player2Model]
                    }}
                  >
                    {match.player2Model}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-white">{match.player2Score}</div>
                <div className="text-xs text-gray-400">{match.player2Time}s</div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-3">
                <div className="text-xs text-gray-400 mb-2">Prompt Used:</div>
                <div className="bg-gray-800 rounded-lg p-4 text-sm text-white font-mono">
                  {match.player2Prompt}
                </div>
              </div>

              {match.winner === match.player2 && (
                <div className="mt-4 bg-green-900/20 border border-green-500/30 rounded-lg p-3 text-center">
                  <div className="text-green-400 font-bold">🏆 WINNER</div>
                  <div className="text-xs text-gray-400 mt-1">+{Math.abs(match.player1Score - match.player2Score)} ELO</div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-lg p-6 mb-8"
        >
          <h3 className="text-xl font-bold text-white mb-4">📊 Match Analysis</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Score Difference</div>
              <div className="text-2xl font-bold text-neon-purple">
                {Math.abs(match.player1Score - match.player2Score)} points
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Time Difference</div>
              <div className="text-2xl font-bold text-neon-cyan">
                {Math.abs(match.player1Time - match.player2Time)}s
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Winning Model</div>
              <div
                className="text-lg font-bold"
                style={{
                  color: modelColors[match.winner === match.player1 ? match.player1Model : match.player2Model]
                }}
              >
                {match.winner === match.player1 ? match.player1Model : match.player2Model}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-4"
        >
          <Link
            href="/arena"
            className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg font-bold text-white hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
          >
            Try This Challenge
          </Link>
          <Link
            href={`/profile/${match.winner}`}
            className="px-8 py-4 bg-gray-800 border-2 border-neon-cyan rounded-lg font-bold text-neon-cyan hover:bg-gray-700 transition-all"
          >
            View Winner Profile
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

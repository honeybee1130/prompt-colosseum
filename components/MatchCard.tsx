'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { modelColors } from '@/lib/mockData';
import type { Match } from '@/lib/mockData';

interface MatchCardProps {
  match: Match;
  index?: number;
}

export default function MatchCard({ match, index = 0 }: MatchCardProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-gray-900 border border-gray-700 rounded-lg p-4 hover:border-neon-cyan transition-all"
    >
      <Link href={`/replay/${match.id}`}>
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs text-gray-400">
            {formatTime(match.timestamp)}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <span>👁️</span>
            <span>{match.spectators}</span>
          </div>
        </div>

        <div className="space-y-2">
          {/* Player 1 */}
          <div className={`flex items-center justify-between p-3 rounded ${
            match.winner === match.player1 ? 'bg-green-900/20 border border-green-500/30' : 'bg-gray-800/50'
          }`}>
            <div className="flex items-center gap-3">
              {match.winner === match.player1 && <span className="text-yellow-400">👑</span>}
              <div>
                <div className="font-bold text-white">{match.player1}</div>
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
              <div className="text-2xl font-bold text-white">{match.player1Score}</div>
              <div className="text-xs text-gray-400">{match.player1Time}s</div>
            </div>
          </div>

          {/* VS Divider */}
          <div className="text-center text-gray-500 font-bold text-sm">VS</div>

          {/* Player 2 */}
          <div className={`flex items-center justify-between p-3 rounded ${
            match.winner === match.player2 ? 'bg-green-900/20 border border-green-500/30' : 'bg-gray-800/50'
          }`}>
            <div className="flex items-center gap-3">
              {match.winner === match.player2 && <span className="text-yellow-400">👑</span>}
              <div>
                <div className="font-bold text-white">{match.player2}</div>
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
              <div className="text-2xl font-bold text-white">{match.player2Score}</div>
              <div className="text-xs text-gray-400">{match.player2Time}s</div>
            </div>
          </div>
        </div>

        <div className="mt-3 text-center">
          <span className="text-xs text-neon-purple hover:text-neon-cyan transition-colors">
            View Replay →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

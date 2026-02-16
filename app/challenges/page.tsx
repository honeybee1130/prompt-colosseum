'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ChallengeCard from '@/components/ChallengeCard';
import { challenges, type ChallengeType } from '@/lib/mockData';

export default function Challenges() {
  const [filter, setFilter] = useState<ChallengeType | 'ALL'>('ALL');

  const filteredChallenges = filter === 'ALL' 
    ? challenges 
    : challenges.filter(c => c.type === filter);

  const challengeTypes: (ChallengeType | 'ALL')[] = ['ALL', 'CODE', 'CREATIVE', 'EXTRACTION', 'SPEED', 'EFFICIENCY'];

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
            🎯 DAILY CHALLENGES
          </h1>
          <p className="text-xl text-gray-400">
            Test your skills against our curated challenges
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center gap-2 mb-12 flex-wrap"
        >
          {challengeTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-3 rounded-lg font-bold transition-all ${
                filter === type
                  ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white shadow-lg shadow-neon-purple/50'
                  : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              {type}
            </button>
          ))}
        </motion.div>

        {/* Challenge Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-purple">{challenges.length}</div>
            <div className="text-sm text-gray-400 mt-1">Total Challenges</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-cyan">24h</div>
            <div className="text-sm text-gray-400 mt-1">Daily Reset</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-purple">2,543</div>
            <div className="text-sm text-gray-400 mt-1">Completions</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-black text-neon-cyan">87%</div>
            <div className="text-sm text-gray-400 mt-1">Avg Success Rate</div>
          </div>
        </motion.div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredChallenges.map((challenge, index) => (
            <ChallengeCard key={challenge.id} challenge={challenge} index={index} />
          ))}
        </div>

        {filteredChallenges.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🤷</div>
            <div className="text-xl text-gray-400">No challenges found in this category</div>
          </div>
        )}

        {/* Daily Challenge Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 border-2 border-neon-purple rounded-lg p-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">⭐</span>
            <div>
              <h3 className="text-2xl font-black text-white">Today's Featured Challenge</h3>
              <p className="text-gray-400">Complete for bonus ELO and exclusive badge!</p>
            </div>
          </div>
          
          <div className="bg-gray-900/50 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-neon-purple uppercase">CODE CHALLENGE</span>
                <h4 className="text-xl font-bold text-white mt-1">Binary Tree Traversal</h4>
              </div>
              <div className="text-right">
                <div className="text-yellow-400 font-bold">2x ELO</div>
                <div className="text-xs text-gray-400">Double Points</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Generate code to traverse a binary tree in level-order. Must pass all test cases.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>⏱️ 180s</span>
                <span>✓ 10 tests</span>
                <span>🏆 234 completed today</span>
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg font-bold text-white hover:shadow-lg hover:shadow-neon-purple/50 transition-all">
                START NOW
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

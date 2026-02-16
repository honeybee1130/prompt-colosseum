'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import UserCard from '@/components/UserCard';
import MatchCard from '@/components/MatchCard';
import { getLeaderboard, matches } from '@/lib/mockData';

export default function Home() {
  const topPlayers = getLeaderboard().slice(0, 5);
  const recentMatches = matches.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-4 px-4 py-2 bg-neon-purple/20 border border-neon-purple rounded-full text-neon-purple text-sm font-bold">
              ⚔️ THE ARENA AWAITS
            </div>
            
            <h1 className="text-6xl sm:text-7xl font-black mb-6 bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-purple bg-clip-text text-transparent animate-pulse-slow">
              PROMPT COLOSSEUM
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Where the best prompt engineers battle for glory. Compete in real-time challenges, 
              climb the ranks, and prove your mastery of AI.
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/arena"
                className="group relative px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg font-bold text-white text-lg hover:shadow-2xl hover:shadow-neon-purple/50 transition-all transform hover:scale-105"
              >
                <span className="relative z-10">ENTER THE ARENA</span>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
              </Link>
              
              <Link
                href="/leaderboard"
                className="px-8 py-4 bg-gray-800 border-2 border-neon-cyan rounded-lg font-bold text-neon-cyan hover:bg-gray-700 transition-all"
              >
                VIEW LEADERBOARD
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
              <div className="text-4xl font-black text-neon-purple mb-2">20</div>
              <div className="text-gray-400">Active Gladiators</div>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
              <div className="text-4xl font-black text-neon-cyan mb-2">1,234</div>
              <div className="text-gray-400">Battles Fought</div>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
              <div className="text-4xl font-black text-neon-purple mb-2">6</div>
              <div className="text-gray-400">AI Models</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-white">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Choose Your Challenge',
                description: 'Select from CODE, CREATIVE, EXTRACTION, SPEED, or EFFICIENCY challenges',
              },
              {
                icon: '🤖',
                title: 'Pick Your Model',
                description: 'Choose your AI weapon: GPT-4o, Claude, Gemini, Grok, Llama, and more',
              },
              {
                icon: '⚔️',
                title: 'Battle & Climb',
                description: 'Compete head-to-head, earn ELO, unlock badges, and dominate the leaderboard',
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-lg p-6 text-center hover:border-neon-purple transition-all"
              >
                <div className="text-5xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Players */}
      <section className="py-16 px-4 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-4xl font-black text-white">Top Gladiators</h2>
            <Link href="/leaderboard" className="text-neon-cyan hover:text-neon-purple transition-colors font-bold">
              View All →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topPlayers.slice(0, 3).map((user, i) => (
              <UserCard key={user.id} user={user} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Battles */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-8">Recent Battles</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {recentMatches.map((match, i) => (
              <MatchCard key={match.id} match={match} index={i} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/arena"
              className="inline-block px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg font-bold text-white hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
            >
              JOIN A BATTLE
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { models, challenges, modelColors, type ModelType, type Challenge } from '@/lib/mockData';

export default function Arena() {
  const [selectedModel, setSelectedModel] = useState<ModelType | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [matchFound, setMatchFound] = useState(false);
  const [battlePhase, setBattlePhase] = useState<'setup' | 'battle' | 'results'>('setup');
  const [prompt, setPrompt] = useState('');
  const [timeLeft, setTimeLeft] = useState(180);
  const [opponentPrompt] = useState('Use advanced prompt engineering techniques to solve this efficiently...');
  const [myScore] = useState(94);
  const [opponentScore] = useState(87);

  useEffect(() => {
    if (battlePhase === 'battle' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(t => Math.max(0, t - 1));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [battlePhase, timeLeft]);

  const handleFindMatch = () => {
    if (!selectedModel || !selectedChallenge) return;
    
    setIsSearching(true);
    setTimeout(() => {
      setMatchFound(true);
      setTimeout(() => {
        setBattlePhase('battle');
        setIsSearching(false);
      }, 2000);
    }, 3000);
  };

  const handleSubmit = () => {
    setBattlePhase('results');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {battlePhase === 'setup' && (
            <motion.div
              key="setup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h1 className="text-5xl font-black text-center mb-12 bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
                ⚔️ ENTER THE ARENA
              </h1>

              {/* Model Selection */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">Choose Your Weapon</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {models.map((model) => (
                    <motion.button
                      key={model}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedModel(model)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedModel === model
                          ? 'border-neon-purple bg-neon-purple/20 shadow-lg shadow-neon-purple/50'
                          : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                      }`}
                    >
                      <div
                        className="w-3 h-3 rounded-full mx-auto mb-2"
                        style={{ backgroundColor: modelColors[model] }}
                      ></div>
                      <div className="text-sm font-bold text-white text-center">{model}</div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Challenge Selection */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">Select Your Challenge</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {challenges.map((challenge) => (
                    <motion.button
                      key={challenge.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedChallenge(challenge)}
                      className={`text-left p-4 rounded-lg border-2 transition-all ${
                        selectedChallenge?.id === challenge.id
                          ? 'border-neon-cyan bg-neon-cyan/20'
                          : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-neon-purple uppercase">{challenge.type}</span>
                        <span className="text-xs text-gray-400">{challenge.difficulty}</span>
                      </div>
                      <div className="font-bold text-white mb-1">{challenge.title}</div>
                      <div className="text-sm text-gray-400 line-clamp-2">{challenge.description}</div>
                      <div className="mt-2 text-xs text-gray-500">⏱️ {challenge.timeLimit}s</div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Find Match Button */}
              <div className="text-center">
                <button
                  onClick={handleFindMatch}
                  disabled={!selectedModel || !selectedChallenge || isSearching}
                  className={`px-12 py-6 text-2xl font-black rounded-lg transition-all transform ${
                    selectedModel && selectedChallenge && !isSearching
                      ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white hover:shadow-2xl hover:shadow-neon-purple/50 hover:scale-105'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isSearching ? (
                    matchFound ? '⚔️ MATCH FOUND!' : '🔍 SEARCHING FOR OPPONENT...'
                  ) : (
                    '⚔️ FIND MATCH'
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {battlePhase === 'battle' && selectedChallenge && (
            <motion.div
              key="battle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Timer */}
              <div className="text-center mb-8">
                <div className={`text-6xl font-black ${timeLeft < 30 ? 'text-red-500 animate-pulse' : 'text-neon-cyan'}`}>
                  {formatTime(timeLeft)}
                </div>
                <div className="text-gray-400 mt-2">Time Remaining</div>
              </div>

              {/* Challenge Info */}
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xs font-bold text-neon-purple uppercase">{selectedChallenge.type}</span>
                    <h2 className="text-2xl font-bold text-white">{selectedChallenge.title}</h2>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-400">Your Model</div>
                    <div
                      className="px-3 py-1 rounded text-sm font-bold"
                      style={{
                        backgroundColor: modelColors[selectedModel!] + '20',
                        color: modelColors[selectedModel!]
                      }}
                    >
                      {selectedModel}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300">{selectedChallenge.description}</p>
              </div>

              {/* Prompt Input */}
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 mb-8">
                <label className="block text-white font-bold mb-3">Your Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter your prompt here..."
                  className="w-full h-40 bg-gray-800 border border-gray-600 rounded-lg p-4 text-white focus:outline-none focus:border-neon-purple resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  onClick={handleSubmit}
                  disabled={!prompt.trim()}
                  className={`px-8 py-4 text-xl font-bold rounded-lg transition-all ${
                    prompt.trim()
                      ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white hover:shadow-lg hover:shadow-neon-purple/50'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  SUBMIT PROMPT
                </button>
              </div>

              {/* Opponent Status */}
              <div className="mt-8 bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="text-gray-400">Opponent:</div>
                  <div className="flex items-center gap-2">
                    <div className="text-white font-bold">CodeNinja</div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="text-sm text-gray-400">Active</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {battlePhase === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.8 }}
                  className="text-8xl mb-4"
                >
                  {myScore > opponentScore ? '🏆' : '😔'}
                </motion.div>
                <h1 className="text-5xl font-black mb-4 text-white">
                  {myScore > opponentScore ? 'VICTORY!' : 'DEFEAT'}
                </h1>
                <div className="text-2xl text-neon-cyan">
                  {myScore > opponentScore ? '+24' : '-18'} ELO
                </div>
              </div>

              {/* Score Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Your Results */}
                <div className={`p-6 rounded-lg border-2 ${
                  myScore > opponentScore ? 'border-green-500 bg-green-900/20' : 'border-gray-700 bg-gray-800'
                }`}>
                  <div className="text-center mb-4">
                    <div className="text-gray-400 mb-2">You (PromptMaster)</div>
                    <div className="text-5xl font-black text-white">{myScore}</div>
                    <div className="text-sm text-gray-400 mt-2">{selectedModel}</div>
                  </div>
                  <div className="bg-gray-900 rounded p-4">
                    <div className="text-xs text-gray-400 mb-2">Your Prompt:</div>
                    <div className="text-sm text-white">{prompt}</div>
                  </div>
                </div>

                {/* Opponent Results */}
                <div className={`p-6 rounded-lg border-2 ${
                  opponentScore > myScore ? 'border-green-500 bg-green-900/20' : 'border-gray-700 bg-gray-800'
                }`}>
                  <div className="text-center mb-4">
                    <div className="text-gray-400 mb-2">CodeNinja</div>
                    <div className="text-5xl font-black text-white">{opponentScore}</div>
                    <div className="text-sm text-gray-400 mt-2">GPT-4o</div>
                  </div>
                  <div className="bg-gray-900 rounded p-4">
                    <div className="text-xs text-gray-400 mb-2">Opponent Prompt:</div>
                    <div className="text-sm text-white">{opponentPrompt}</div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => {
                    setBattlePhase('setup');
                    setPrompt('');
                    setTimeLeft(180);
                    setMatchFound(false);
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg font-bold text-white hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
                >
                  BATTLE AGAIN
                </button>
                <button
                  onClick={() => window.location.href = '/leaderboard'}
                  className="px-8 py-4 bg-gray-800 border-2 border-neon-cyan rounded-lg font-bold text-neon-cyan hover:bg-gray-700 transition-all"
                >
                  VIEW LEADERBOARD
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

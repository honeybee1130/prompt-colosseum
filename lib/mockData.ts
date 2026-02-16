export type ChallengeType = 'CODE' | 'CREATIVE' | 'EXTRACTION' | 'SPEED' | 'EFFICIENCY';
export type ModelType = 'GPT-4o' | 'Claude-3.5' | 'Gemini-2.0' | 'Grok-2' | 'Llama-3' | 'GPT-4o-mini';

export interface User {
  id: string;
  username: string;
  elo: number;
  wins: number;
  losses: number;
  totalMatches: number;
  favoriteModel: ModelType;
  bestChallengeType: ChallengeType;
  currentStreak: number;
  badges: string[];
  joinedDate: string;
}

export interface Challenge {
  id: string;
  type: ChallengeType;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  timeLimit: number; // in seconds
  testCases?: number;
}

export interface Match {
  id: string;
  challengeId: string;
  player1: string;
  player2: string;
  player1Model: ModelType;
  player2Model: ModelType;
  player1Prompt: string;
  player2Prompt: string;
  player1Score: number;
  player2Score: number;
  player1Time: number;
  player2Time: number;
  winner: string;
  timestamp: string;
  spectators: number;
}

export const models: ModelType[] = ['GPT-4o', 'Claude-3.5', 'Gemini-2.0', 'Grok-2', 'Llama-3', 'GPT-4o-mini'];

export const modelColors: Record<ModelType, string> = {
  'GPT-4o': '#10a37f',
  'Claude-3.5': '#cc785c',
  'Gemini-2.0': '#4285f4',
  'Grok-2': '#ff6b6b',
  'Llama-3': '#5b21b6',
  'GPT-4o-mini': '#059669',
};

export const users: User[] = [
  {
    id: '1',
    username: 'PromptMaster',
    elo: 2387,
    wins: 156,
    losses: 43,
    totalMatches: 199,
    favoriteModel: 'Claude-3.5',
    bestChallengeType: 'CODE',
    currentStreak: 12,
    badges: ['🏆 Grand Champion', '⚡ Speed Demon', '🎯 Perfect Score'],
    joinedDate: '2025-01-15',
  },
  {
    id: '2',
    username: 'TokenWhisperer',
    elo: 2241,
    wins: 134,
    losses: 56,
    totalMatches: 190,
    favoriteModel: 'GPT-4o',
    bestChallengeType: 'EFFICIENCY',
    currentStreak: 8,
    badges: ['💎 Efficiency Expert', '🎨 Creative Genius'],
    joinedDate: '2025-01-18',
  },
  {
    id: '3',
    username: 'CodeNinja',
    elo: 2156,
    wins: 98,
    losses: 34,
    totalMatches: 132,
    favoriteModel: 'GPT-4o',
    bestChallengeType: 'CODE',
    currentStreak: 5,
    badges: ['💻 Code Master', '🔥 Hot Streak'],
    joinedDate: '2025-02-01',
  },
  {
    id: '4',
    username: 'AIArtisan',
    elo: 2089,
    wins: 112,
    losses: 67,
    totalMatches: 179,
    favoriteModel: 'Gemini-2.0',
    bestChallengeType: 'CREATIVE',
    currentStreak: 3,
    badges: ['🎨 Creative Genius', '🌟 Rising Star'],
    joinedDate: '2025-01-22',
  },
  {
    id: '5',
    username: 'DataExtractor',
    elo: 1987,
    wins: 87,
    losses: 45,
    totalMatches: 132,
    favoriteModel: 'Claude-3.5',
    bestChallengeType: 'EXTRACTION',
    currentStreak: 4,
    badges: ['📊 Data Wizard', '🎯 Perfect Score'],
    joinedDate: '2025-02-05',
  },
  {
    id: '6',
    username: 'SpeedRacer',
    elo: 1923,
    wins: 76,
    losses: 54,
    totalMatches: 130,
    favoriteModel: 'GPT-4o-mini',
    bestChallengeType: 'SPEED',
    currentStreak: 2,
    badges: ['⚡ Speed Demon', '💨 Lightning Fast'],
    joinedDate: '2025-02-08',
  },
  {
    id: '7',
    username: 'ClaudeConnoisseur',
    elo: 1876,
    wins: 93,
    losses: 78,
    totalMatches: 171,
    favoriteModel: 'Claude-3.5',
    bestChallengeType: 'CREATIVE',
    currentStreak: 1,
    badges: ['🌟 Rising Star'],
    joinedDate: '2025-01-28',
  },
  {
    id: '8',
    username: 'GrokGuru',
    elo: 1834,
    wins: 68,
    losses: 52,
    totalMatches: 120,
    favoriteModel: 'Grok-2',
    bestChallengeType: 'CODE',
    currentStreak: 6,
    badges: ['🔥 Hot Streak', '⚔️ Challenger'],
    joinedDate: '2025-02-10',
  },
  {
    id: '9',
    username: 'EfficiencyKing',
    elo: 1792,
    wins: 81,
    losses: 69,
    totalMatches: 150,
    favoriteModel: 'GPT-4o-mini',
    bestChallengeType: 'EFFICIENCY',
    currentStreak: 0,
    badges: ['💎 Efficiency Expert'],
    joinedDate: '2025-02-02',
  },
  {
    id: '10',
    username: 'PromptPioneer',
    elo: 1745,
    wins: 59,
    losses: 48,
    totalMatches: 107,
    favoriteModel: 'Gemini-2.0',
    bestChallengeType: 'EXTRACTION',
    currentStreak: 2,
    badges: ['🌟 Rising Star'],
    joinedDate: '2025-02-11',
  },
  {
    id: '11',
    username: 'LlamaLord',
    elo: 1698,
    wins: 54,
    losses: 56,
    totalMatches: 110,
    favoriteModel: 'Llama-3',
    bestChallengeType: 'CODE',
    currentStreak: 1,
    badges: ['⚔️ Challenger'],
    joinedDate: '2025-02-06',
  },
  {
    id: '12',
    username: 'CreativeCoach',
    elo: 1654,
    wins: 72,
    losses: 83,
    totalMatches: 155,
    favoriteModel: 'Claude-3.5',
    bestChallengeType: 'CREATIVE',
    currentStreak: 0,
    badges: ['🎨 Creative Genius'],
    joinedDate: '2025-01-25',
  },
  {
    id: '13',
    username: 'BattleBot',
    elo: 1612,
    wins: 48,
    losses: 52,
    totalMatches: 100,
    favoriteModel: 'GPT-4o',
    bestChallengeType: 'SPEED',
    currentStreak: 3,
    badges: ['⚔️ Challenger'],
    joinedDate: '2025-02-12',
  },
  {
    id: '14',
    username: 'PromptNovice',
    elo: 1567,
    wins: 42,
    losses: 58,
    totalMatches: 100,
    favoriteModel: 'GPT-4o-mini',
    bestChallengeType: 'EXTRACTION',
    currentStreak: 0,
    badges: [],
    joinedDate: '2025-02-13',
  },
  {
    id: '15',
    username: 'TacticianTom',
    elo: 1523,
    wins: 38,
    losses: 47,
    totalMatches: 85,
    favoriteModel: 'Grok-2',
    bestChallengeType: 'CODE',
    currentStreak: 1,
    badges: ['⚔️ Challenger'],
    joinedDate: '2025-02-09',
  },
  {
    id: '16',
    username: 'AIApprentice',
    elo: 1456,
    wins: 29,
    losses: 41,
    totalMatches: 70,
    favoriteModel: 'Llama-3',
    bestChallengeType: 'CREATIVE',
    currentStreak: 0,
    badges: [],
    joinedDate: '2025-02-14',
  },
  {
    id: '17',
    username: 'CodeCrusher',
    elo: 1389,
    wins: 34,
    losses: 52,
    totalMatches: 86,
    favoriteModel: 'GPT-4o',
    bestChallengeType: 'CODE',
    currentStreak: 2,
    badges: ['💻 Code Master'],
    joinedDate: '2025-02-07',
  },
  {
    id: '18',
    username: 'PromptPupil',
    elo: 1245,
    wins: 18,
    losses: 32,
    totalMatches: 50,
    favoriteModel: 'GPT-4o-mini',
    bestChallengeType: 'SPEED',
    currentStreak: 0,
    badges: [],
    joinedDate: '2025-02-15',
  },
  {
    id: '19',
    username: 'RookieRumbler',
    elo: 1156,
    wins: 12,
    losses: 28,
    totalMatches: 40,
    favoriteModel: 'Gemini-2.0',
    bestChallengeType: 'EXTRACTION',
    currentStreak: 1,
    badges: [],
    joinedDate: '2025-02-15',
  },
  {
    id: '20',
    username: 'BeginnerBrawler',
    elo: 897,
    wins: 8,
    losses: 27,
    totalMatches: 35,
    favoriteModel: 'Llama-3',
    bestChallengeType: 'CREATIVE',
    currentStreak: 0,
    badges: [],
    joinedDate: '2025-02-16',
  },
];

export const challenges: Challenge[] = [
  {
    id: 'c1',
    type: 'CODE',
    title: 'Binary Tree Traversal',
    description: 'Generate code to traverse a binary tree in level-order. Must pass all test cases.',
    difficulty: 'Medium',
    timeLimit: 180,
    testCases: 10,
  },
  {
    id: 'c2',
    type: 'CREATIVE',
    title: 'Haiku Generator',
    description: 'Write the most beautiful haiku about artificial intelligence. Judged on creativity, imagery, and adherence to form.',
    difficulty: 'Medium',
    timeLimit: 120,
  },
  {
    id: 'c3',
    type: 'EXTRACTION',
    title: 'Invoice Parser',
    description: 'Extract all key information from a messy invoice: date, total, line items, vendor.',
    difficulty: 'Hard',
    timeLimit: 150,
  },
  {
    id: 'c4',
    type: 'SPEED',
    title: 'Prime Factorization',
    description: 'Find the prime factorization of 982451653. Fastest correct answer wins.',
    difficulty: 'Easy',
    timeLimit: 60,
  },
  {
    id: 'c5',
    type: 'EFFICIENCY',
    title: 'Text Summarization',
    description: 'Summarize a 5000-word article in exactly 100 words. Fewest tokens used wins.',
    difficulty: 'Hard',
    timeLimit: 180,
  },
  {
    id: 'c6',
    type: 'CODE',
    title: 'Regex Email Validator',
    description: 'Create a regex pattern that validates email addresses with 99%+ accuracy.',
    difficulty: 'Expert',
    timeLimit: 240,
    testCases: 50,
  },
  {
    id: 'c7',
    type: 'CREATIVE',
    title: 'Sci-Fi Story Opening',
    description: 'Write the opening paragraph of a sci-fi story that hooks the reader immediately.',
    difficulty: 'Hard',
    timeLimit: 150,
  },
];

export const matches: Match[] = [
  {
    id: 'm1',
    challengeId: 'c1',
    player1: 'PromptMaster',
    player2: 'CodeNinja',
    player1Model: 'Claude-3.5',
    player2Model: 'GPT-4o',
    player1Prompt: 'Write a Python function that implements level-order traversal using a queue data structure. Include error handling for empty trees.',
    player2Prompt: 'Create a BFS implementation for binary tree level-order traversal with optimal time complexity.',
    player1Score: 95,
    player2Score: 88,
    player1Time: 142,
    player2Time: 156,
    winner: 'PromptMaster',
    timestamp: '2026-02-16T05:23:00Z',
    spectators: 47,
  },
  {
    id: 'm2',
    challengeId: 'c2',
    player1: 'AIArtisan',
    player2: 'CreativeCoach',
    player1Model: 'Gemini-2.0',
    player2Model: 'Claude-3.5',
    player1Prompt: 'Compose a haiku about AI that contrasts silicon and soul, incorporating seasonal imagery.',
    player2Prompt: 'Write a traditional haiku about artificial intelligence with nature metaphors.',
    player1Score: 92,
    player2Score: 85,
    player1Time: 98,
    player2Time: 115,
    winner: 'AIArtisan',
    timestamp: '2026-02-16T04:45:00Z',
    spectators: 23,
  },
  {
    id: 'm3',
    challengeId: 'c4',
    player1: 'SpeedRacer',
    player2: 'TokenWhisperer',
    player1Model: 'GPT-4o-mini',
    player2Model: 'GPT-4o',
    player1Prompt: 'Calculate prime factors of 982451653',
    player2Prompt: 'Find all prime factors of the number 982451653 using efficient factorization',
    player1Score: 100,
    player2Score: 100,
    player1Time: 23,
    player2Time: 31,
    winner: 'SpeedRacer',
    timestamp: '2026-02-16T03:12:00Z',
    spectators: 34,
  },
  {
    id: 'm4',
    challengeId: 'c3',
    player1: 'DataExtractor',
    player2: 'PromptPioneer',
    player1Model: 'Claude-3.5',
    player2Model: 'Gemini-2.0',
    player1Prompt: 'Parse this invoice and extract: vendor name, invoice date, invoice number, line items with descriptions and prices, subtotal, tax, and total. Output as structured JSON.',
    player2Prompt: 'Extract all financial details from this invoice including dates, amounts, and line items.',
    player1Score: 98,
    player2Score: 84,
    player1Time: 128,
    player2Time: 143,
    winner: 'DataExtractor',
    timestamp: '2026-02-16T02:34:00Z',
    spectators: 18,
  },
  {
    id: 'm5',
    challengeId: 'c5',
    player1: 'EfficiencyKing',
    player2: 'TokenWhisperer',
    player1Model: 'GPT-4o-mini',
    player2Model: 'GPT-4o',
    player1Prompt: 'Summarize in exactly 100 words',
    player2Prompt: 'Provide a concise 100-word summary that captures the key points and maintains readability',
    player1Score: 88,
    player2Score: 94,
    player1Time: 87,
    player2Time: 102,
    winner: 'TokenWhisperer',
    timestamp: '2026-02-16T01:56:00Z',
    spectators: 12,
  },
];

export function calculateEloChange(winnerElo: number, loserElo: number, kFactor: number = 32): number {
  const expectedScore = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400));
  return Math.round(kFactor * (1 - expectedScore));
}

export function getUserStats(username: string) {
  const user = users.find(u => u.username === username);
  if (!user) return null;

  const userMatches = matches.filter(
    m => m.player1 === username || m.player2 === username
  );

  const winRate = user.totalMatches > 0 ? (user.wins / user.totalMatches * 100).toFixed(1) : '0.0';

  return {
    ...user,
    winRate,
    recentMatches: userMatches.slice(0, 10),
  };
}

export function getLeaderboard(sortBy: 'elo' | 'wins' | 'winRate' = 'elo') {
  const sorted = [...users].sort((a, b) => {
    if (sortBy === 'elo') return b.elo - a.elo;
    if (sortBy === 'wins') return b.wins - a.wins;
    const aWinRate = a.totalMatches > 0 ? a.wins / a.totalMatches : 0;
    const bWinRate = b.totalMatches > 0 ? b.wins / b.totalMatches : 0;
    return bWinRate - aWinRate;
  });

  return sorted.map((user, index) => ({
    ...user,
    rank: index + 1,
    winRate: user.totalMatches > 0 ? (user.wins / user.totalMatches * 100).toFixed(1) : '0.0',
  }));
}

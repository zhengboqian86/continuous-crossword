'use client';

import { useState, useEffect } from 'react';

interface Clue {
  clue: string;
  answer: string;
  length: number;
}

export default function Home() {
  const [clue, setClue] = useState<Clue | null>(null);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchClue = async () => {
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/clue');
      const data = await res.json();
      setClue(data);
      setInput('');
    } catch (error) {
      setMessage('Failed to load clue');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchClue();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clue) return;

    if (input.toLowerCase().trim() === clue.answer.toLowerCase()) {
      setScore(score + 10);
      setStreak(streak + 1);
      setMessage('✓ Correct!');
      setTimeout(() => fetchClue(), 1000);
    } else {
      setStreak(0);
      setMessage('✗ Try again');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2 text-indigo-600">
          Continuous Crossword
        </h1>
        
        <div className="flex justify-between text-sm text-gray-600 mb-6">
          <span>Score: <strong>{score}</strong></span>
          <span>Streak: <strong>{streak}</strong></span>
        </div>

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : clue ? (
          <>
            <div className="bg-indigo-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600 mb-1">Clue:</p>
              <p className="text-lg font-medium text-gray-800">{clue.clue}</p>
              <p className="text-xs text-gray-500 mt-2">({clue.length} letters)</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Your answer..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                autoFocus
              />
              
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Submit
              </button>
            </form>

            {message && (
              <div className={`mt-4 text-center font-medium ${
                message.includes('✓') ? 'text-green-600' : 'text-red-600'
              }`}>
                {message}
              </div>
            )}
          </>
        ) : null}
      </div>
    </main>
  );
}

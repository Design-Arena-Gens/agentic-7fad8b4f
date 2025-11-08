'use client';

import React, { useState, useEffect } from 'react';
import { Context } from '@/lib/habitModel';
import { Movie } from '@/lib/ldosComoda';

interface CompositionalDemoProps {
  onContextChange: (context: Context) => void;
  recommendations: Array<{ itemId: number; score: number; source: string }>;
  movies: Movie[];
}

export default function CompositionalDemo({ onContextChange, recommendations, movies }: CompositionalDemoProps) {
  const [context, setContext] = useState<Context>({
    time: 'evening',
    location: 'home',
    social: 'alone',
    mood: 'neutral'
  });

  useEffect(() => {
    onContextChange(context);
  }, [context]);

  const updateContext = (key: keyof Context, value: string) => {
    setContext(prev => ({ ...prev, [key]: value }));
  };

  const getMovieTitle = (itemId: number): string => {
    const movie = movies.find(m => m.id === itemId);
    return movie ? `${movie.title} (${movie.genre})` : `Movie ${itemId}`;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Compositional Context Builder</h3>
        <p className="text-gray-600 mb-4">
          Select context features to see compositional generalization in action. The system transfers learned behaviors across novel context combinations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Time</label>
          <select
            className="w-full p-2 border rounded"
            value={context.time}
            onChange={(e) => updateContext('time', e.target.value)}
          >
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
            <option value="night">Night</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Location</label>
          <select
            className="w-full p-2 border rounded"
            value={context.location}
            onChange={(e) => updateContext('location', e.target.value)}
          >
            <option value="home">Home</option>
            <option value="cinema">Cinema</option>
            <option value="friend">Friend's Place</option>
            <option value="public">Public Transport</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Social</label>
          <select
            className="w-full p-2 border rounded"
            value={context.social}
            onChange={(e) => updateContext('social', e.target.value)}
          >
            <option value="alone">Alone</option>
            <option value="partner">With Partner</option>
            <option value="friends">With Friends</option>
            <option value="family">With Family</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Mood</label>
          <select
            className="w-full p-2 border rounded"
            value={context.mood}
            onChange={(e) => updateContext('mood', e.target.value)}
          >
            <option value="happy">Happy</option>
            <option value="sad">Sad</option>
            <option value="neutral">Neutral</option>
            <option value="excited">Excited</option>
            <option value="bored">Bored</option>
          </select>
        </div>
      </div>

      <div className="border-t pt-4">
        <h4 className="font-bold mb-3">Compositional Recommendations</h4>
        {recommendations.length > 0 ? (
          <div className="space-y-2">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div className="flex-1">
                  <span className="font-medium">{idx + 1}. {getMovieTitle(rec.itemId)}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">
                    Score: {rec.score.toFixed(3)}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded ${
                    rec.source === 'hybrid' ? 'bg-purple-100 text-purple-800' :
                    rec.source === 'symbolic' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {rec.source}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No recommendations available for this context</p>
        )}
      </div>

      <div className="border-t pt-4">
        <h4 className="font-bold mb-2">How it works:</h4>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          <li><strong>Compositional Transfer:</strong> Combines learned patterns from similar contexts</li>
          <li><strong>Habit Equation:</strong> Habits = Context × [Behaviors × (Repetition + Reinforcement)]</li>
          <li><strong>Novel Contexts:</strong> Generalizes to unseen context combinations</li>
          <li><strong>Source Tags:</strong> Neural (learned), Symbolic (rules), Hybrid (both)</li>
        </ul>
      </div>
    </div>
  );
}

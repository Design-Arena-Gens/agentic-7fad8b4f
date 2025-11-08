'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Habit } from '@/lib/habitModel';

interface HabitVisualizerProps {
  habits: Map<string, Habit>;
}

export default function HabitVisualizer({ habits }: HabitVisualizerProps) {
  // Convert habits to chart data
  const habitData = Array.from(habits.entries()).map(([sig, habit]) => ({
    context: sig.substring(0, 20) + '...',
    fullContext: sig,
    behaviors: habit.behaviors.length,
    repetition: habit.repetitionScore,
    reinforcement: habit.reinforcementScore,
    strength: habit.habitStrength,
  })).sort((a, b) => b.strength - a.strength).slice(0, 10);

  // Radar chart data for top habit
  const topHabit = habitData[0];
  const radarData = topHabit ? [
    { metric: 'Behaviors', value: Math.min(topHabit.behaviors / 10, 1) },
    { metric: 'Repetition', value: topHabit.repetition },
    { metric: 'Reinforcement', value: topHabit.reinforcement },
    { metric: 'Habit Strength', value: topHabit.strength },
  ] : [];

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-bold mb-4">Habit Strength by Context</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={habitData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="context" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="strength" fill="#8884d8" name="Habit Strength" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4">Repetition vs Reinforcement</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={habitData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="context" angle={-45} textAnchor="end" height={100} />
              <YAxis domain={[0, 1]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="repetition" fill="#82ca9d" name="Repetition" />
              <Bar dataKey="reinforcement" fill="#ffc658" name="Reinforcement" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {topHabit && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4">Top Habit Profile</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis domain={[0, 1]} />
                <Radar name="Strength" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

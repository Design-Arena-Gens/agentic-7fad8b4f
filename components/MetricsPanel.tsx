'use client';

import React from 'react';

interface MetricsPanelProps {
  metrics: {
    accuracy: number;
    hitRate: number;
    coverage: number;
  };
  datasetStats: {
    totalInteractions: number;
    uniqueContexts: number;
    avgHabitStrength: number;
  };
}

export default function MetricsPanel({ metrics, datasetStats }: MetricsPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Compositional Generalization</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">Accuracy</span>
              <span className="text-sm font-medium">{(metrics.accuracy * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${metrics.accuracy * 100}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">Hit Rate</span>
              <span className="text-sm font-medium">{(metrics.hitRate * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all"
                style={{ width: `${metrics.hitRate * 100}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">Coverage</span>
              <span className="text-sm font-medium">{(metrics.coverage * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${metrics.coverage * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Dataset Statistics</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Interactions</span>
            <span className="text-lg font-bold">{datasetStats.totalInteractions}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Unique Contexts</span>
            <span className="text-lg font-bold">{datasetStats.uniqueContexts}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Avg Habit Strength</span>
            <span className="text-lg font-bold">{datasetStats.avgHabitStrength.toFixed(3)}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Approach</h3>
        <div className="text-sm text-gray-700 space-y-2">
          <p><strong>Neuro-Symbolic AI:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Neural: TensorFlow.js embeddings</li>
            <li>Symbolic: Habit rules</li>
            <li>Hybrid: Combined reasoning</li>
          </ul>
          <p className="mt-3"><strong>Compositional:</strong></p>
          <p className="ml-2">Transfer patterns across novel context combinations</p>
        </div>
      </div>
    </div>
  );
}

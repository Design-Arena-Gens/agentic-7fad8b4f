'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Context, buildHabitProfile } from '@/lib/habitModel';
import {
  compositionalTransfer,
  extractSymbolicRules,
  evaluateCompositionalGeneralization
} from '@/lib/compositionalGeneralization';
import { generateSyntheticDataset, splitCompositionalDataset } from '@/lib/ldosComoda';
import { NeurosymbolicCARS } from '@/lib/neurosymbolic';

// Dynamic imports to avoid SSR issues
const HabitVisualizer = dynamic(() => import('@/components/HabitVisualizer'), { ssr: false });
const CompositionalDemo = dynamic(() => import('@/components/CompositionalDemo'), { ssr: false });
const MetricsPanel = dynamic(() => import('@/components/MetricsPanel'), { ssr: false });

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [neuralLoading, setNeuralLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [movies, setMovies] = useState<any[]>([]);
  const [currentContext, setCurrentContext] = useState<Context>({
    time: 'evening',
    location: 'home',
    social: 'alone',
    mood: 'neutral'
  });
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [metrics, setMetrics] = useState({
    accuracy: 0,
    hitRate: 0,
    coverage: 0
  });
  const [datasetStats, setDatasetStats] = useState({
    totalInteractions: 0,
    uniqueContexts: 0,
    avgHabitStrength: 0
  });
  const [nsModel, setNsModel] = useState<NeurosymbolicCARS | null>(null);
  const [useNeural, setUseNeural] = useState(false);

  useEffect(() => {
    initializeSystem();
  }, []);

  useEffect(() => {
    if (profile || nsModel) {
      updateRecommendations(currentContext);
    }
  }, [currentContext, profile, nsModel, useNeural]);

  async function initializeSystem() {
    setLoading(true);

    // Generate synthetic LDOS-CoMoDa-style dataset
    const { dataset, movies: movieList } = generateSyntheticDataset(5, 50);
    setMovies(movieList);

    // Split for evaluation
    const { train, test } = splitCompositionalDataset(dataset, 0.2);

    // Build habit profile from training data
    const userBehaviors = train.map(item => ({
      context: item.context,
      behavior: item.behavior
    }));

    const habitProfile = buildHabitProfile(userBehaviors);
    setProfile(habitProfile);

    // Extract symbolic rules
    const rules = extractSymbolicRules(habitProfile, 2);

    // Evaluate compositional generalization
    const testCases = test.map(item => ({
      context: item.context,
      actualBehavior: item.behavior.itemId
    }));

    const evalMetrics = evaluateCompositionalGeneralization(habitProfile, testCases);
    setMetrics(evalMetrics);

    // Calculate dataset statistics
    const avgStrength = Array.from(habitProfile.habits.values())
      .reduce((sum, h) => sum + h.habitStrength, 0) / habitProfile.habits.size;

    setDatasetStats({
      totalInteractions: dataset.length,
      uniqueContexts: habitProfile.habits.size,
      avgHabitStrength: avgStrength
    });

    setLoading(false);

    // Train neuro-symbolic model in background
    trainNeuralModel(userBehaviors, rules);
  }

  async function trainNeuralModel(userBehaviors: any[], rules: any[]) {
    setNeuralLoading(true);
    try {
      const ns = new NeurosymbolicCARS();
      await ns.train(userBehaviors, rules);
      setNsModel(ns);
    } catch (error) {
      console.error('Neural training error:', error);
    }
    setNeuralLoading(false);
  }

  function updateRecommendations(context: Context) {
    if (useNeural && nsModel) {
      const recs = nsModel.predict(context, 5);
      setRecommendations(recs);
    } else if (profile) {
      const recs = compositionalTransfer(context, profile, 5);
      setRecommendations(recs);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing Compositional CARS System...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg shadow-lg">
          <h1 className="text-4xl font-bold mb-2">Compositional Generalization in CARS</h1>
          <p className="text-lg opacity-90">
            Neuro-Symbolic AI for Context-Aware Recommendations with Habit Modeling
          </p>
          <p className="text-sm mt-2 opacity-75">
            Habits = Context × [Behaviors × (Repetition + Positive Reinforcement)]
          </p>
        </div>

        {/* Model Toggle */}
        <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
          <div>
            <h3 className="font-bold">Inference Mode</h3>
            <p className="text-sm text-gray-600">
              {useNeural ? 'Neuro-Symbolic (Neural + Symbolic Rules)' : 'Symbolic Only (Compositional Transfer)'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {neuralLoading && (
              <span className="text-sm text-gray-500">Training neural model...</span>
            )}
            <button
              onClick={() => setUseNeural(!useNeural)}
              disabled={!nsModel}
              className={`px-4 py-2 rounded font-medium transition-colors ${
                useNeural
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-800'
              } ${!nsModel ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-80'}`}
            >
              {useNeural ? 'Neural ON' : 'Neural OFF'}
            </button>
          </div>
        </div>

        {/* Metrics */}
        <MetricsPanel metrics={metrics} datasetStats={datasetStats} />

        {/* Interactive Demo */}
        <CompositionalDemo
          onContextChange={setCurrentContext}
          recommendations={recommendations}
          movies={movies}
        />

        {/* Habit Visualization */}
        {profile && <HabitVisualizer habits={profile.habits} />}

        {/* Implementation Summary */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Implementation Summary</h2>

          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-bold text-lg mb-2">🎯 Challenge</h3>
              <p>Integrate compositional generalization in modern AI for CARS using neuro-symbolic techniques on LDOS-CoMoDa dataset</p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">💡 Solution Architecture</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Habit Model:</strong> Habits = Context × [Behaviors × (Repetition + Reinforcement)]</li>
                <li><strong>Compositional Transfer:</strong> Decompose contexts into atomic features, match partial patterns</li>
                <li><strong>Neural Component:</strong> TensorFlow.js for learning distributed context-item embeddings</li>
                <li><strong>Symbolic Component:</strong> Explicit rule extraction for interpretability</li>
                <li><strong>Hybrid Fusion:</strong> Weighted combination of neural predictions and symbolic rules</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">🔬 Key Features</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Context decomposition for compositional reasoning</li>
                <li>Partial context matching enables zero-shot transfer</li>
                <li>Habit strength quantifies behavior-context associations</li>
                <li>Multi-dimensional context similarity (time, location, social, mood)</li>
                <li>Symbolic rule extraction for explainability</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">📊 Evaluation</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Accuracy:</strong> Correct predictions on novel contexts</li>
                <li><strong>Hit Rate:</strong> Success rate when coverage exists</li>
                <li><strong>Coverage:</strong> Ability to handle novel combinations</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">🚀 Implementation Steps</h3>
              <ol className="list-decimal list-inside space-y-1 ml-4">
                <li>Model contexts as compositional feature vectors</li>
                <li>Compute habit strength using repetition + reinforcement</li>
                <li>Extract symbolic rules from habit patterns</li>
                <li>Train neural embeddings for context-item associations</li>
                <li>Implement compositional transfer via partial matching</li>
                <li>Fuse neural and symbolic predictions</li>
                <li>Evaluate on held-out novel context combinations</li>
              </ol>
            </div>

            <div className="border-t pt-4 mt-4">
              <h3 className="font-bold text-lg mb-2">📚 Research Foundation</h3>
              <p className="text-sm">
                This approach combines <strong>compositional generalization</strong> (Lake et al., 2018),
                <strong>habit formation theory</strong> (Wood & Rünger, 2016),
                and <strong>neuro-symbolic AI</strong> (Garcez et al., 2019)
                to enable context-aware recommenders that transfer learned behaviors to novel situations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

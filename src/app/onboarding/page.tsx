'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

interface OnboardingData {
  sportType: string[]
  frequency: string
  goal: string
  stravaConnected: boolean
}

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<OnboardingData>({
    sportType: [],
    frequency: '',
    goal: '',
    stravaConnected: false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const sportTypes = [
    { id: 'running', label: 'Course à pied', icon: '/runner.svg' },
    { id: 'cycling', label: 'Cyclisme', icon: '/cyclist.svg' },
    { id: 'gym', label: 'Musculation', icon: '/gym.svg' },
    { id: 'swimming', label: 'Natation', icon: '/swimmer.svg' },
  ]

  const frequencies = [
    { id: '2-3', label: '2-3 fois par semaine' },
    { id: '4-5', label: '4-5 fois par semaine' },
    { id: 'daily', label: 'Tous les jours' },
  ]

  const goals = [
    { id: 'fitness', label: 'Rester en forme' },
    { id: 'performance', label: 'Améliorer mes performances' },
    { id: 'weight', label: 'Perdre du poids' },
    { id: 'muscle', label: 'Gagner en muscle' },
  ]

  const toggleSportType = (sportId: string) => {
    setData(prev => ({
      ...prev,
      sportType: prev.sportType.includes(sportId)
        ? prev.sportType.filter(s => s !== sportId)
        : [...prev.sportType, sportId]
    }))
  }

  const handleConnectStrava = () => {
    const token = localStorage.getItem('token')
    if (token) {
      window.location.href = `/api/auth/strava?token=${encodeURIComponent(token)}`
    }
  }

  const handleSubmit = async () => {
    if (step < 3) {
      setStep(step + 1)
      return
    }

    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/user/preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sportTypes: data.sportType,
          trainingFrequency: data.frequency,
          goal: data.goal,
        }),
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la sauvegarde')
      }

      // Redirect to dashboard
      window.location.href = '/dashboard'
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-red-900/30 px-6 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Bienvenue sur SportTrainer</h1>
          <p className="text-gray-400">Étape {step} sur 3 - Configurez vos préférences d&apos;entraînement</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gray-900 border border-red-900/30 rounded-xl p-8 animate-slide-up">
          {error && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-600 text-red-500 rounded-lg">
              {error}
            </div>
          )}

          {/* Step 1: Sport Type */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Quels sports pratiquez-vous ?</h2>
              <p className="text-gray-400 mb-8">Sélectionnez tous les sports que vous pratiquez régulièrement</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {sportTypes.map(sport => (
                  <button
                    key={sport.id}
                    onClick={() => toggleSportType(sport.id)}
                    className={`p-6 rounded-xl border-2 transition duration-300 ${
                      data.sportType.includes(sport.id)
                        ? 'border-red-600 bg-red-600/10'
                        : 'border-gray-700 bg-gray-800/50 hover:border-red-600/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src={sport.icon}
                        alt={sport.label}
                        width={40}
                        height={40}
                        className={data.sportType.includes(sport.id) ? 'animate-glow' : ''}
                      />
                      <span className="font-medium text-left">{sport.label}</span>
                      {data.sportType.includes(sport.id) && (
                        <div className="ml-auto text-red-600 text-2xl">✓</div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Training Frequency */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Combien de fois vous entraînez-vous ?</h2>
              <p className="text-gray-400 mb-8">Cela nous aide à créer des plans adaptatifs</p>

              <div className="space-y-3 mb-8">
                {frequencies.map(freq => (
                  <button
                    key={freq.id}
                    onClick={() => setData({ ...data, frequency: freq.id })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition duration-300 ${
                      data.frequency === freq.id
                        ? 'border-red-600 bg-red-600/10'
                        : 'border-gray-700 bg-gray-800/50 hover:border-red-600/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{freq.label}</span>
                      {data.frequency === freq.id && (
                        <span className="text-red-600 text-2xl">✓</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-6">Quel est votre objectif principal ?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {goals.map(goal => (
                    <button
                      key={goal.id}
                      onClick={() => setData({ ...data, goal: goal.id })}
                      className={`p-4 rounded-lg border-2 text-left transition duration-300 ${
                        data.goal === goal.id
                          ? 'border-red-600 bg-red-600/10'
                          : 'border-gray-700 bg-gray-800/50 hover:border-red-600/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{goal.label}</span>
                        {data.goal === goal.id && (
                          <span className="text-red-600 text-2xl">✓</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Strava Integration */}
          {step === 3 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Connectez votre compte Strava</h2>
              <p className="text-gray-400 mb-8">
                Synchronisez vos activités Strava pour des recommandations encore plus précises
              </p>

              <div className="bg-gradient-to-br from-red-900/20 to-gray-900 border border-red-900/30 rounded-xl p-8 mb-8 text-center">
                <div className="mb-6 animate-float inline-block">
                  <Image src="/cyclist.svg" alt="Strava" width={100} height={100} />
                </div>
                <h3 className="text-xl font-bold mb-2">Intégration Strava</h3>
                <p className="text-gray-400 mb-6">
                  En connectant Strava, nous pouvons analyser vos performances passées et vous créer un plan
                  d&apos;entraînement personnalisé basé sur vos vraies données.
                </p>
                <button
                  onClick={handleConnectStrava}
                  className="px-8 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-bold transition duration-300 animate-scale-bounce inline-block"
                >
                  Connecter Strava
                </button>
              </div>

              <div className="text-center p-4 bg-gray-800/50 rounded-lg text-gray-400 text-sm">
                Vous pouvez aussi connecter Strava plus tard depuis votre profil
              </div>
            </div>
          )}

          {/* Error if no sport selected */}
          {step === 1 && data.sportType.length === 0 && (
            <div className="p-3 bg-yellow-900/20 border border-yellow-600 text-yellow-500 rounded mb-4 text-sm">
              Veuillez sélectionner au moins un sport
            </div>
          )}

          {/* Error if no frequency selected */}
          {step === 2 && (!data.frequency || !data.goal) && (
            <div className="p-3 bg-yellow-900/20 border border-yellow-600 text-yellow-500 rounded mb-4 text-sm">
              Veuillez remplir tous les champs
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className={`px-6 py-3 rounded-lg font-medium transition duration-300 flex-1 ${
                step === 1
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              Précédent
            </button>

            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-lg font-medium transition duration-300 text-gray-400 hover:text-gray-300 text-center"
            >
              Passer
            </Link>

            <button
              onClick={handleSubmit}
              disabled={
                (step === 1 && data.sportType.length === 0) ||
                (step === 2 && (!data.frequency || !data.goal)) ||
                loading
              }
              className={`px-6 py-3 rounded-lg font-medium transition duration-300 flex-1 ${
                (step === 1 && data.sportType.length === 0) ||
                (step === 2 && (!data.frequency || !data.goal)) ||
                loading
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-red-600 text-white hover:bg-red-700 animate-scale-bounce'
              }`}
            >
              {loading ? 'Chargement...' : step === 3 ? 'Terminer' : 'Suivant'}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mt-8">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition duration-300 ${
                s <= step ? 'bg-red-600' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Workout {
  id: string
  title: string
  description?: string
  level: number
  duration: number
  exercises: Exercise[]
}

interface Exercise {
  id: string
  name: string
  sets?: number
  reps?: number
  duration?: number
  distance?: number
}

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWorkouts()
  }, [])

  const fetchWorkouts = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/workouts', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setWorkouts(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des entraînements:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Chargement...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-red-900/30 px-6 py-8 animate-slide-down">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Mes Entraînements</h1>
            <p className="text-gray-400">Gérez et planifiez vos entraînements</p>
          </div>
          <Link
            href="/dashboard/workouts/new"
            className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition duration-300 animate-scale-bounce"
          >
            + Nouvel Entraînement
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {workouts.length === 0 ? (
          <div className="text-center py-16 animate-slide-up">
            <div className="mb-4 animate-bounce-slow inline-block">
              <Image src="/gym.svg" alt="Empty" width={100} height={100} />
            </div>
            <h2 className="text-2xl font-bold mb-4">Aucun entraînement</h2>
            <p className="text-gray-400 mb-8">
              Commencez par créer votre premier entraînement
            </p>
            <Link
              href="/dashboard/workouts/new"
              className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition duration-300 animate-scale-bounce"
            >
              Créer un Entraînement
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workouts.map((workout, idx) => (
              <div
                key={workout.id}
                className={`bg-gray-900 border border-red-900/30 rounded-xl p-6 hover:border-red-600/50 hover:animate-glow transition duration-300 animate-slide-up delay-${(idx % 3) * 100}`}
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {workout.title}
                  </h3>
                  {workout.description && (
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {workout.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  <span>Niveau {workout.level}</span>
                  <span>•</span>
                  <span>{workout.duration} min</span>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">
                    {workout.exercises.length} exercice
                    {workout.exercises.length > 1 ? 's' : ''}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/dashboard/workouts/${workout.id}`}
                    className="flex-1 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-500 rounded-lg transition duration-300 text-center font-medium"
                  >
                    Voir
                  </Link>
                  <Link
                    href={`/dashboard/workouts/${workout.id}/edit`}
                    className="flex-1 px-4 py-2 border border-red-900/30 hover:border-red-600/50 text-gray-300 rounded-lg transition duration-300 text-center font-medium"
                  >
                    Éditer
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

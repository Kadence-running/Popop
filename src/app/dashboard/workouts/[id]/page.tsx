'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

interface Exercise {
  id: string
  name: string
  sets?: number
  reps?: number
  duration?: number
  distance?: number
  notes?: string
}

interface Workout {
  id: string
  title: string
  description?: string
  level: number
  duration: number
  exercises: Exercise[]
}

export default function WorkoutDetailsPage() {
  const params = useParams()
  const workoutId = params.id as string
  const [workout, setWorkout] = useState<Workout | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchWorkout()
  }, [workoutId])

  const fetchWorkout = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/workouts/${workoutId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Entraînement non trouvé')
      }

      const data = await response.json()
      setWorkout(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet entraînement ?')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/workouts/${workoutId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        window.location.href = '/dashboard/workouts'
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Chargement...</p>
      </div>
    )
  }

  if (error || !workout) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center flex-col gap-4">
        <p className="text-red-500">{error || 'Entraînement non trouvé'}</p>
        <Link href="/dashboard/workouts" className="text-red-400 hover:text-red-300">
          Retour aux entraînements
        </Link>
      </div>
    )
  }

  const getLevelLabel = (level: number) => {
    const labels = ['', 'Débutant', 'Intermédiaire', 'Avancé', 'Expert']
    return labels[level] || 'Inconnu'
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-red-900/30 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/dashboard/workouts"
            className="text-red-500 hover:text-red-400 mb-4 inline-block"
          >
            ← Retour
          </Link>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">{workout.title}</h1>
              {workout.description && (
                <p className="text-gray-400">{workout.description}</p>
              )}
            </div>
            <div className="flex gap-2">
              <Link
                href={`/dashboard/workouts/${workout.id}/edit`}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition duration-300"
              >
                Éditer
              </Link>
              <button
                onClick={handleDelete}
                className="px-4 py-2 border border-red-600 text-red-500 hover:bg-red-600/10 rounded-lg font-medium transition duration-300"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Info Cards */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Niveau</p>
            <p className="text-2xl font-bold">{getLevelLabel(workout.level)}</p>
          </div>
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Durée</p>
            <p className="text-2xl font-bold">{workout.duration} min</p>
          </div>
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Exercices</p>
            <p className="text-2xl font-bold">{workout.exercises.length}</p>
          </div>
        </div>

        {/* Exercises */}
        <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Exercices</h2>

          {workout.exercises.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              Aucun exercice dans cet entraînement
            </p>
          ) : (
            <div className="space-y-4">
              {workout.exercises.map((exercise, index) => (
                <div
                  key={exercise.id}
                  className="p-6 bg-gray-800/50 border border-gray-700 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold">
                      {index + 1}. {exercise.name}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    {exercise.sets && (
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Séries</p>
                        <p className="font-bold">{exercise.sets}</p>
                      </div>
                    )}
                    {exercise.reps && (
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Répétitions</p>
                        <p className="font-bold">{exercise.reps}</p>
                      </div>
                    )}
                    {exercise.duration && (
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Durée</p>
                        <p className="font-bold">{exercise.duration}s</p>
                      </div>
                    )}
                    {exercise.distance && (
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Distance</p>
                        <p className="font-bold">{exercise.distance}km</p>
                      </div>
                    )}
                  </div>

                  {exercise.notes && (
                    <p className="text-gray-300 text-sm mt-3">
                      <span className="text-gray-400">Notes:</span> {exercise.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

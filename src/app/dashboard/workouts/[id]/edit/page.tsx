'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

interface ExerciseInput {
  id: string
  name: string
  sets?: number
  reps?: number
  duration?: number
  distance?: number
  notes?: string
  order: number
}

interface Workout {
  id: string
  title: string
  description?: string
  level: number
  duration: number
  exercises: ExerciseInput[]
}

export default function EditWorkoutPage() {
  const params = useParams()
  const workoutId = params.id as string
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [level, setLevel] = useState(1)
  const [duration, setDuration] = useState(30)
  const [exercises, setExercises] = useState<ExerciseInput[]>([])
  const [currentExercise, setCurrentExercise] = useState<Partial<ExerciseInput>>({
    name: '',
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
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

      const data: Workout = await response.json()
      setTitle(data.title)
      setDescription(data.description || '')
      setLevel(data.level)
      setDuration(data.duration)
      setExercises(data.exercises)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  const addExercise = () => {
    if (!currentExercise.name) {
      setError('Veuillez entrer un nom d\'exercice')
      return
    }

    const newExercise: ExerciseInput = {
      id: Math.random().toString(),
      name: currentExercise.name,
      sets: currentExercise.sets,
      reps: currentExercise.reps,
      duration: currentExercise.duration,
      distance: currentExercise.distance,
      notes: currentExercise.notes,
      order: exercises.length,
    }

    setExercises([...exercises, newExercise])
    setCurrentExercise({ name: '' })
    setError('')
  }

  const removeExercise = (id: string) => {
    setExercises(exercises.filter((ex) => ex.id !== id))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    if (!title) {
      setError('Le titre est obligatoire')
      setSubmitting(false)
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/workouts/${workoutId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          level,
          duration,
          exercises,
        }),
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la mise à jour')
      }

      window.location.href = `/dashboard/workouts/${workoutId}`
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setSubmitting(false)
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
      <div className="bg-gray-900 border-b border-red-900/30 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href={`/dashboard/workouts/${workoutId}`}
            className="text-red-500 hover:text-red-400 mb-4 inline-block"
          >
            ← Retour
          </Link>
          <h1 className="text-4xl font-bold">Éditer l&apos;entraînement</h1>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="p-4 bg-red-900/20 border border-red-600 text-red-500 rounded-lg">
              {error}
            </div>
          )}

          {/* Basic Info */}
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Informations générales</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Titre de l&apos;entraînement *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition"
                  placeholder="Ex: Entraînement cardio du lundi"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition resize-none"
                  placeholder="Décrivez votre entraînement..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Niveau de difficulté
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(parseInt(e.target.value))}
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition"
                  >
                    <option value={1}>Débutant</option>
                    <option value={2}>Intermédiaire</option>
                    <option value={3}>Avancé</option>
                    <option value={4}>Expert</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Durée (minutes)
                  </label>
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition"
                    min="5"
                    max="240"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Exercises */}
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Exercices</h2>

            {/* Add Exercise Form */}
            <div className="mb-6 p-4 bg-gray-800/50 border border-gray-700 rounded-lg">
              <h3 className="font-medium mb-4">Ajouter un exercice</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  value={currentExercise.name || ''}
                  onChange={(e) =>
                    setCurrentExercise({ ...currentExercise, name: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-red-600 transition"
                  placeholder="Nom de l'exercice"
                />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <input
                    type="number"
                    value={currentExercise.sets || ''}
                    onChange={(e) =>
                      setCurrentExercise({
                        ...currentExercise,
                        sets: parseInt(e.target.value) || undefined,
                      })
                    }
                    className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-red-600 transition"
                    placeholder="Séries"
                  />
                  <input
                    type="number"
                    value={currentExercise.reps || ''}
                    onChange={(e) =>
                      setCurrentExercise({
                        ...currentExercise,
                        reps: parseInt(e.target.value) || undefined,
                      })
                    }
                    className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-red-600 transition"
                    placeholder="Répétitions"
                  />
                  <input
                    type="number"
                    value={currentExercise.duration || ''}
                    onChange={(e) =>
                      setCurrentExercise({
                        ...currentExercise,
                        duration: parseInt(e.target.value) || undefined,
                      })
                    }
                    className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-red-600 transition"
                    placeholder="Durée (sec)"
                  />
                  <input
                    type="number"
                    value={currentExercise.distance || ''}
                    onChange={(e) =>
                      setCurrentExercise({
                        ...currentExercise,
                        distance: parseFloat(e.target.value) || undefined,
                      })
                    }
                    step="0.1"
                    className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-red-600 transition"
                    placeholder="Distance (km)"
                  />
                </div>

                <button
                  type="button"
                  onClick={addExercise}
                  className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition duration-300"
                >
                  Ajouter l&apos;exercice
                </button>
              </div>
            </div>

            {/* Exercises List */}
            {exercises.length > 0 && (
              <div className="space-y-2">
                {exercises.map((exercise, index) => (
                  <div
                    key={exercise.id}
                    className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg flex items-start justify-between"
                  >
                    <div className="flex-1">
                      <p className="font-medium">{index + 1}. {exercise.name}</p>
                      <div className="text-xs text-gray-400 mt-2 flex flex-wrap gap-3">
                        {exercise.sets && <span>Séries: {exercise.sets}</span>}
                        {exercise.reps && <span>Reps: {exercise.reps}</span>}
                        {exercise.duration && <span>Durée: {exercise.duration}s</span>}
                        {exercise.distance && <span>Distance: {exercise.distance}km</span>}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeExercise(exercise.id)}
                      className="ml-4 px-3 py-1 text-red-500 hover:text-red-400 text-sm"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition duration-300 disabled:opacity-50"
            >
              {submitting ? 'Mise à jour en cours...' : 'Mettre à jour'}
            </button>
            <Link
              href={`/dashboard/workouts/${workoutId}`}
              className="flex-1 px-6 py-3 border border-gray-700 text-gray-300 font-bold rounded-lg hover:border-gray-600 transition duration-300 text-center"
            >
              Annuler
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

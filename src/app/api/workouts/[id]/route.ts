import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]
    const workoutId = params.id

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    // TODO: Fetch workout from database
    const workout = {
      id: workoutId,
      title: 'Sample Workout',
      description: 'This is a sample workout',
      level: 1,
      duration: 30,
      exercises: [],
    }

    return NextResponse.json(workout, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Entraînement non trouvé' },
      { status: 404 }
    )
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]
    const workoutId = params.id

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    const { title, description, level, duration, exercises } = await req.json()

    // TODO: Update workout in database
    const updatedWorkout = {
      id: workoutId,
      title,
      description,
      level,
      duration,
      exercises,
    }

    return NextResponse.json(updatedWorkout, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour' },
      { status: 400 }
    )
  }
}

export async function DELETE(req: NextRequest, { params: _params }: { params: { id: string } }) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    // TODO: Delete workout from database

    return NextResponse.json(
      { message: 'Entraînement supprimé' },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la suppression' },
      { status: 400 }
    )
  }
}

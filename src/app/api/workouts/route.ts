import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    // TODO: Fetch workouts from database
    const workouts: any[] = []

    return NextResponse.json(workouts, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors du chargement des entraînements' },
      { status: 400 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    const { title, description, level, duration, exercises } = await req.json()

    // TODO: Save workout to database
    const newWorkout = {
      id: Math.random().toString(),
      title,
      description,
      level,
      duration,
      exercises,
    }

    return NextResponse.json(newWorkout, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la création' },
      { status: 400 }
    )
  }
}

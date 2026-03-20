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

    // TODO: Fetch sessions from database or Strava
    const sessions: any[] = []

    return NextResponse.json(sessions, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors du chargement des séances' },
      { status: 400 }
    )
  }
}

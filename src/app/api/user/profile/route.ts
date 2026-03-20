import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]
    const stravaToken = req.cookies.get('strava_token')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    let userProfile = {
      id: '1',
      email: 'user@example.com',
      firstName: 'John',
      lastName: 'Doe',
      total_sessions: 0,
      stats_level: 1,
      strava_id: null as string | null,
    }

    // Si l'utilisateur a un token Strava, récupérer ses vraies données
    if (stravaToken) {
      try {
        const athleteResponse = await fetch('https://www.strava.com/api/v3/athlete', {
          headers: {
            Authorization: `Bearer ${stravaToken}`,
          },
        })

        if (athleteResponse.ok) {
          const athlete = await athleteResponse.json()

          // Récupérer les statistiques de l'athlète
          const statsResponse = await fetch('https://www.strava.com/api/v3/athletes/' + athlete.id + '/stats', {
            headers: {
              Authorization: `Bearer ${stravaToken}`,
            },
          })

          let stats = null
          if (statsResponse.ok) {
            stats = await statsResponse.json()
          }

          userProfile = {
            id: athlete.id.toString(),
            email: athlete.email || 'user@example.com',
            firstName: athlete.firstname || 'Utilisateur',
            lastName: athlete.lastname || 'Strava',
            total_sessions: stats ? (stats.all_run_totals.count + stats.all_ride_totals.count + stats.all_swim_totals.count) : 0,
            stats_level: Math.min(10, Math.floor((stats ? stats.all_run_totals.count : 0) / 10) + 1),
            strava_id: athlete.id.toString(),
          }
        }
      } catch (stravaError) {
        console.error('Erreur lors de la récupération des données Strava:', stravaError)
        // Continuer avec les données par défaut si Strava échoue
      }
    }

    return NextResponse.json(userProfile, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors du chargement du profil' },
      { status: 400 }
    )
  }
}

export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    const { firstName, lastName, bio } = await req.json()

    // TODO: Verify token and update user in database
    const updatedUser = {
      id: '1',
      email: 'user@example.com',
      firstName,
      lastName,
      bio,
      total_sessions: 0,
      stats_level: 1,
    }

    return NextResponse.json(updatedUser, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour du profil' },
      { status: 400 }
    )
  }
}

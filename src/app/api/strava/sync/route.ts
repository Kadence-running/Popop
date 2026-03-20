import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]
    const stravaToken = req.cookies.get('strava_token')?.value

    if (!token || !stravaToken) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      )
    }

    // Récupérer le profil de l'athlète depuis Strava
    const athleteResponse = await fetch('https://www.strava.com/api/v3/athlete', {
      headers: {
        Authorization: `Bearer ${stravaToken}`,
      },
    })

    if (!athleteResponse.ok) {
      throw new Error('Erreur lors de la récupération du profil Strava')
    }

    const athlete = await athleteResponse.json()

    // Récupérer les activités depuis Strava
    const activitiesResponse = await fetch(
      'https://www.strava.com/api/v3/athlete/activities?per_page=30&page=1',
      {
        headers: {
          Authorization: `Bearer ${stravaToken}`,
        },
      }
    )

    if (!activitiesResponse.ok) {
      throw new Error('Erreur lors de la récupération des activités Strava')
    }

    const activities = await activitiesResponse.json()

    // TODO: Sauvegarder les vraies données en base de données
    // Pour l'instant, retourner les données réelles
    const sessions = activities.map((activity: any) => ({
      id: activity.id.toString(),
      title: activity.name,
      date: activity.start_date,
      duration: Math.round(activity.moving_time / 60), // Convertir en minutes
      distance: activity.distance / 1000, // Convertir en km
      type: activity.type.toLowerCase(),
      strava_id: activity.id.toString(),
    }))

    return NextResponse.json({
      message: 'Synchronisation réussie',
      athlete: {
        id: athlete.id,
        username: athlete.username,
        firstname: athlete.firstname,
        lastname: athlete.lastname,
        city: athlete.city,
        state: athlete.state,
        country: athlete.country,
        sex: athlete.sex,
        weight: athlete.weight,
      },
      sessions,
      totalActivities: activities.length,
    })
  } catch (error) {
    console.error('Erreur lors de la synchronisation Strava:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la synchronisation' },
      { status: 500 }
    )
  }
}

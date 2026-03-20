import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const authHeader = request.headers.get('Authorization')
    
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { sportTypes, trainingFrequency, goal } = body

    // TODO: Validate and save to database
    // For now, store in session/memory
    console.log('Preferences saved:', {
      sportTypes,
      trainingFrequency,
      goal,
    })

    return NextResponse.json({
      message: 'Préférences sauvegardées',
      data: {
        sportTypes,
        trainingFrequency,
        goal,
      }
    })
  } catch (error) {
    console.error('Error saving preferences:', error)
    return NextResponse.json(
      { error: 'Erreur de serveur' },
      { status: 500 }
    )
  }
}

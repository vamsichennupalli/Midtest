import type { NextRequest } from 'next/server'
import coursesData from '@/data/courses.json'

type Level = 'beginner' | 'intermediate' | 'advanced'

const VALID_LEVELS = new Set<Level>(['beginner', 'intermediate', 'advanced'])

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const level = searchParams.get('level')

  let courses = coursesData.courses.map(({ lessons: _lessons, ...course }) => course)

  if (level !== null) {
    if (!VALID_LEVELS.has(level as Level)) {
      return Response.json(
        { error: `Invalid level. Must be one of: ${[...VALID_LEVELS].join(', ')}` },
        { status: 400 }
      )
    }
    courses = courses.filter((c) => c.level === level)
  }

  return Response.json({ courses, total: courses.length })
}

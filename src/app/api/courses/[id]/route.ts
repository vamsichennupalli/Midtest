import coursesData from '@/data/courses.json'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const course = coursesData.courses.find((c) => c.id === id)

  if (!course) {
    return Response.json({ error: 'Course not found' }, { status: 404 })
  }

  return Response.json({ course })
}

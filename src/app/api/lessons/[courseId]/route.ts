import coursesData from '@/data/courses.json'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params

  const course = coursesData.courses.find((c) => c.id === courseId)

  if (!course) {
    return Response.json({ error: 'Course not found' }, { status: 404 })
  }

  const lessons = [...course.lessons].sort((a, b) => a.order_index - b.order_index)

  return Response.json({ courseId, lessons, total: lessons.length })
}

import { Card, CardContent } from '@/components/ui/card'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/routes-example/')({
  component: RouteComponent,
  validateSearch: (search?: Record<string, unknown>): { page?: number, limit?: number } => {
    return {
      page: Number(search?.page) || undefined,
      limit: Number(search?.limit) || undefined,
    }
  }
})

function RouteComponent() {
  const search = Route.useSearch()
  const page = search.page ?? 1
  const limit = search.limit ?? 10

  const ids = Array.from({ length: 10 }, (_, i) => i + 1).map(i => i + (page - 1) * limit)
  return <div>
    <h2 className="text-2xl font-bold mb-4">Routes Example</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {ids.map((id) => (
        <Card key={id} className="text-lg">
          <CardContent>
            <Link to={`/routes-example/$id`} params={{
              id,
            }}>Example Route {id}</Link>
          </CardContent>
        </Card>
      ))}
    </div>
    <div className="mt-6 flex justify-between">
      {page > 1 ? (
        <Link
          to="/routes-example"
          search={{ page: page - 1, limit }}
          replace
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Previous
        </Link>
      ) : <div />}
  {      ids.length === limit ? (
        <Link
          to="/routes-example"
          search={{ page: page + 1, limit }}
          replace
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Next
        </Link>
      ) : <div />}
    </div>
  </div>
}

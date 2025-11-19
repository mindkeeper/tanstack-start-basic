import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/routes-example/$id')({
  component: RouteComponent,
  params: {
    parse: (params) => {
      const id = Number(params.id)
      return { id }
    },
  },

})

function RouteComponent() {
    const { id } = Route.useParams()
  return <div>
    <h2 className="text-2xl font-bold mb-4">Route Example {id}</h2>
    <p>This is the detail page for route example with ID: {id}</p>
  </div>
}

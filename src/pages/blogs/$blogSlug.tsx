import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/blogs/$blogSlug')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/blogs/$blogSlug"!</div>
}

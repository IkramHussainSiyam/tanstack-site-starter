import { createFileRoute, type AbsoluteToPath } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <p className="mt-4 text-lg" data-test="test-1" data-test-2="test-2">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
    </div>
  )
}

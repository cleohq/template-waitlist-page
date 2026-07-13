'use client'

export default function MainApp() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-semibold mb-4">{'{{PROJECT_NAME}}'}</h1>
        <p className="text-gray-600">Your app is being built. Features will appear here as they ship.</p>
      </div>
    </main>
  )
}

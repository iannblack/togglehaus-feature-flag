import Link from 'next/link'
export default function Home() {
  return (
    <main className="p-8 space-y-4">
      <h1 className="text-3xl font-bold">togglehaus</h1>
      <p className="text-gray-600">Feature flags admin dashboard</p>
      <Link href="/flags" className="text-blue-600 underline">Go to Flags</Link>
    </main>
  )
}

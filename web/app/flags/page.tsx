'use client'
import { useQuery } from '@tanstack/react-query'
import { getFlags } from '../components/api'
import FlagTable from '../components/FlagTable'

export default function FlagsPage() {
  const { data, isLoading } = useQuery({ queryKey: ['flags'], queryFn: getFlags })
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold mb-4">Flags</h1>
      {isLoading ? 'Loading…' : <FlagTable flags={data || []} />}
    </main>
  )
}

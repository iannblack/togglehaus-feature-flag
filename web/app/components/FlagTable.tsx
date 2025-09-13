'use client'
import type { Flag } from './api'

export default function FlagTable({ flags }: { flags: Flag[] }) {
  return (
    <table className="w-full bg-white shadow-sm border">
      <thead>
        <tr className="bg-gray-100 text-left">
          <th className="p-2">Key</th>
          <th className="p-2">Enabled</th>
          <th className="p-2">Tags</th>
        </tr>
      </thead>
      <tbody>
        {flags.map(f=> (
          <tr key={f.id} className="border-t">
            <td className="p-2 font-mono">{f.key}</td>
            <td className="p-2">{f.enabled ? '✅' : '❌'}</td>
            <td className="p-2">{f.tags?.join(', ')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

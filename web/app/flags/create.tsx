'use client'
import { useState } from 'react'
import { createFlag } from '../components/api'

export default function CreateFlag() {
  const [key, setKey] = useState('')
  const [desc, setDesc] = useState('')
  return (
    <form className="space-y-3" onSubmit={async (e)=>{e.preventDefault(); await createFlag({key, description: desc});}}>
      <input className="border p-2 w-full" placeholder="key" value={key} onChange={e=>setKey(e.target.value)} />
      <input className="border p-2 w-full" placeholder="description" value={desc} onChange={e=>setDesc(e.target.value)} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
    </form>
  )
}

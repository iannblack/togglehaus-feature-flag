const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000'
export type Flag = { id:string; key:string; description?:string; enabled:boolean; tags:string[] }
export async function getFlags(): Promise<Flag[]> {
  const r = await fetch(`${BASE}/api/flags`, { cache: 'no-store' })
  return r.json()
}
export async function createFlag(body:Partial<Flag>) {
  const r = await fetch(`${BASE}/api/flags`, { method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer dev'}, body: JSON.stringify(body) })
  if(!r.ok) throw new Error('failed')
  return r.json()
}

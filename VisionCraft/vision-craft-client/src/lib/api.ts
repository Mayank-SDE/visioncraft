// src/lib/api.ts
const BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:8089'

// ---- Types ----
export type Project = {
  id: string
  name: string
  description?: string
  status: 'draft' | 'processing' | 'ready' | 'error'
  createdAt: string
  updatedAt: string
  outputs?: { modelUrl?: string; key?: string }
}

// ---- Projects ----
export async function createProject(input: { name: string; description?: string }) {
  const r = await fetch(`${BASE}/v1/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!r.ok) throw new Error('createProject failed')
  return (await r.json()) as Project
}

export async function getProject(id: string) {
  const r = await fetch(`${BASE}/v1/projects/${id}`)
  if (!r.ok) throw new Error('getProject failed')
  return (await r.json()) as Project
}

// ---- Uploads ----
export async function uploadFiles(projectId: string, files: File[], onProgress?: (pct: number) => void) {
  const form = new FormData()
  files.forEach(f => form.append('file', f, f.name))
  const url = `${BASE}/v1/uploads?projectId=${encodeURIComponent(projectId)}`
  // native fetch has no per-chunk progress; keep UI smooth by simulating:
  onProgress?.(10)
  const r = await fetch(url, { method: 'POST', body: form })
  if (!r.ok) throw new Error('upload failed')
  onProgress?.(100)
  return await r.json() as { files: string[] }
}

// ---- Jobs ----
// client src/lib/api.ts
export async function startJob(projectId: string, type: 'photogrammetry'|'lidar'|'mixed') {
  const r = await fetch(`${BASE}/v1/jobs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId, type }),
  });
  if (!r.ok) throw new Error('startJob failed');
  return (await r.json()) as { jobId: string };
}



export function streamProgress(jobId: string, onEvent: (e: any) => void): () => void {
  const ev = new EventSource(`${BASE}/v1/jobs/${encodeURIComponent(jobId)}/stream`)
  ev.onmessage = (m) => {
    try { onEvent(JSON.parse(m.data)) } catch {}
  }
  ev.onerror = () => { /* no-op; keep alive */ }
  return () => ev.close()
}

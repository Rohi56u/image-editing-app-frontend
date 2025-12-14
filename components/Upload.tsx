'use client'

import { useState } from 'react'
import { startJob } from '../lib/api'

interface UploadProps {
  onJobStarted: (jobId: string) => void
}

export default function Upload({ onJobStarted }: UploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!file) return alert('Select a file first')
    setLoading(true)
    try {
      const data = await startJob(file)
      // assume API returns { jobId: "..." }
      onJobStarted && onJobStarted(data.jobId)
    } catch (err: any) {
      console.error(err)
      alert('Upload failed: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="cyber-border p-6 bg-[var(--muted)]">
      <h2 className="text-xl font-bold mb-4 text-[var(--primary)]">
        UPLOAD MODULE
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-2">
            SELECT IMAGE FILE:
          </label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={e => setFile(e.target.files?.[0] || null)}
            className="cyber-input w-full"
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="cyber-button disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'PROCESSING...' : 'INITIATE JOB'}
        </button>
      </form>
    </div>
  )
}

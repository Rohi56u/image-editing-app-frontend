'use client'

import { useEffect, useState } from 'react'
import { pollStatus } from '../lib/api'

interface ResultsProps {
  jobId: string | null
}

interface Job {
  done: boolean
  summary?: any
  progress?: string
  error?: string
}

export default function Results({ jobId }: ResultsProps) {
  const [job, setJob] = useState<Job | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!jobId) return
    let timer: NodeJS.Timeout
    let cancelled = false

    async function run() {
      try {
        const res = await pollStatus(jobId)
        if (cancelled) return
        setJob(res)
        if (!res.done) {
          timer = setTimeout(run, 3000)
        }
      } catch (err: any) {
        setError(err.message)
      }
    }

    run()
    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
    }
  }, [jobId])

  if (!jobId) {
    return (
      <div className="cyber-border p-6 bg-[var(--muted)]">
        <h2 className="text-xl font-bold mb-4 text-[var(--primary)]">
          RESULTS MODULE
        </h2>
        <p className="text-[var(--muted)]">
          [AWAITING JOB INITIALIZATION]
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="cyber-border p-6 bg-[var(--muted)] border-red-500">
        <h2 className="text-xl font-bold mb-4 text-red-500">
          ERROR REPORT
        </h2>
        <p className="text-red-400">
          SYSTEM ERROR: {error}
        </p>
      </div>
    )
  }

  if (!job) {
    return (
      <div className="cyber-border p-6 bg-[var(--muted)]">
        <h2 className="text-xl font-bold mb-4 text-[var(--primary)]">
          RESULTS MODULE
        </h2>
        <p className="text-[var(--accent)] animate-pulse">
          [POLLING STATUS...]
        </p>
      </div>
    )
  }

  if (!job.summary) {
    return (
      <div className="cyber-border p-6 bg-[var(--muted)]">
        <h2 className="text-xl font-bold mb-4 text-[var(--primary)]">
          PROCESSING STATUS
        </h2>
        <div className="space-y-2">
          <p className="text-[var(--accent)]">
            JOB IN PROGRESS...
          </p>
          {job.progress && (
            <p className="text-sm text-[var(--muted)]">
              {job.progress}
            </p>
          )}
          <div className="w-full bg-[var(--border)] h-2">
            <div className="bg-[var(--primary)] h-2 animate-pulse" style={{width: '60%'}}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cyber-border p-6 bg-[var(--muted)]">
      <h2 className="text-xl font-bold mb-4 text-[var(--primary)]">
        RESULTS OUTPUT
      </h2>
      <div className="bg-[var(--background)] p-4 border border-[var(--border)]">
        <pre className="text-sm overflow-auto text-[var(--foreground)]">
          {JSON.stringify(job, null, 2)}
        </pre>
      </div>
    </div>
  )
}

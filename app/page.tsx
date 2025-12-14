'use client'

import { useState } from 'react'
import Upload from '../components/Upload'
import Results from '../components/Results'

export default function Home() {
  const [jobId, setJobId] = useState<string | null>(null)

  return (
    <div className="space-y-8">
      <Upload onJobStarted={setJobId} />
      <div className="border-t border-[var(--border)] pt-8">
        <Results jobId={jobId} />
      </div>
    </div>
  )
}
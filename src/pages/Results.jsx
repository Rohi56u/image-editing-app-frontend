// src/pages/Results.jsx
import React, { useEffect, useState } from 'react';
import { pollStatus } from '../utils/api';

export default function Results({ jobId }) {
  const [job, setJob] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!jobId) return;
    let timer;
    let cancelled = false;

    async function run() {
      try {
        const res = await pollStatus(jobId);
        if (cancelled) return;
        setJob(res);
        if (!res.done) {
          timer = setTimeout(run, 3000);
        }
      } catch (err) {
        setError(err.message);
      }
    }

    run();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [jobId]);

  if (!jobId) return <div>Select a file and start a job first.</div>;
  if (error) return <div style={{color:'red'}}>Error: {error}</div>;
  if (!job) return <div>Checking job status…</div>;

  if (!job.summary) return <div>No result yet — processing: {job.progress ?? ''}</div>;

  return (
    <div>
      <h2>Result</h2>
      <pre>{JSON.stringify(job, null, 2)}</pre>
      {/* Render summary as needed */}
    </div>
  );
}

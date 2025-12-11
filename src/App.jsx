import React, { useState } from 'react';
import Upload from './pages/Upload';
import Results from './pages/Results';

export default function App() {
  const [jobId, setJobId] = useState(null);

  return (
    <div style={{ padding: 20 }}>
      <h1>Image Edit App (frontend)</h1>
      <Upload onJobStarted={setJobId} />
      <hr />
      <Results jobId={jobId} />
    </div>
  );
}

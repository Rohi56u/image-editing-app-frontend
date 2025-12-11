// src/pages/Upload.jsx
import React, { useState } from 'react';
import { startJob } from '../utils/api';

export default function Upload({ onJobStarted }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) return alert('Select a file first');
    setLoading(true);
    try {
      const data = await startJob(file);
      // assume API returns { jobId: "..." }
      onJobStarted && onJobStarted(data.jobId);
    } catch (err) {
      console.error(err);
      alert('Upload failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Upload Image</h2>
      <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
      <br />
      <button type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Start'}</button>
    </form>
  );
}

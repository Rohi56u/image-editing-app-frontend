const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://y6cdj6hrsh.execute-api.us-east-1.amazonaws.com/dev/";

// Start job (upload image)
export async function startJob(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE}`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload failed");
  return res.json();
}

// Poll for job status
export async function pollStatus(jobId) {
  const res = await fetch(`${API_BASE}?jobId=${jobId}`);

  if (!res.ok) throw new Error("Polling failed");
  return res.json();
}

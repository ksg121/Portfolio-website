export async function interviewRequest(path, body) {
  const base = import.meta.env.VITE_CHAT_API_URL?.trim();
  if (!base) throw new Error('Interview service is not configured.');
  const response = await fetch(base.replace(/\/$/, '') + '/api/v1/interview/' + path, {
    method: body ? 'POST' : 'GET',
    headers: body ? {'Content-Type': 'application/json'} : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(90000)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(typeof result.detail === 'string' ? result.detail : 'Interview request failed. Try again.');
  return result;
}

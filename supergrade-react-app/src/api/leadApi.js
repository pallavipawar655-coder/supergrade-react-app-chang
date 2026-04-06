const API_BASE = process.env.REACT_APP_API_BASE || '';

export async function submitLead(payload) {
  const response = await fetch(`${API_BASE}/api/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    let errorMessage = `Request failed (${response.status})`;
    try {
      const errorBody = await response.json();
      if (errorBody && errorBody.message) {
        errorMessage = errorBody.message;
      }
    } catch (err) {
      // ignore JSON parse errors
    }
    throw new Error(errorMessage);
  }

  return response.json();
}

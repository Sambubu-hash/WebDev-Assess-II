// Every request to the Express server goes through this file.
async function request(path, method = 'GET', data) {
  const response = await fetch(`/api/habits${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
  });

  // If the server says something went wrong, pass its message on to the app
  if (!response.ok) {
    const problem = await response.json().catch(() => ({}));
    throw new Error(problem.error || 'Could not reach the server. Is it running?');
  }

  // 204 means "done, nothing to send back"
  return response.status === 204 ? null : response.json();
}

export const getHabits = () => request('');
export const getStats = () => request('/stats');
export const createHabit = (details) => request('', 'POST', details);
export const updateHabit = (id, details) => request(`/${id}`, 'PUT', details);
export const deleteHabit = (id) => request(`/${id}`, 'DELETE');
export const toggleHabit = (id, date) => request(`/${id}/toggle`, 'POST', { date });
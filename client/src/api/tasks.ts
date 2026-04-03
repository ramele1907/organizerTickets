import type { Task, TaskFormData } from '../types/task';

const BASE = '/api/tasks';

function getToken() {
  return localStorage.getItem('auth_token') ?? '';
}

async function checkResponse(res: Response) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { error?: string }).error ?? res.statusText);
  }
  if (res.status === 204) return undefined;
  return res.json();
}

function authHeaders(): HeadersInit {
  return { Authorization: `Bearer ${getToken()}` };
}

function jsonRequest(method: string, body: unknown) {
  return {
    method,
    headers: { ...authHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export const getTasks = (resolved: boolean): Promise<Task[]> =>
  fetch(`${BASE}?resolved=${resolved}`, { headers: authHeaders() }).then(checkResponse);

export const createTask = (data: TaskFormData): Promise<Task> =>
  fetch(BASE, jsonRequest('POST', data)).then(checkResponse);

export const updateTask = (id: number, data: TaskFormData): Promise<Task> =>
  fetch(`${BASE}/${id}`, jsonRequest('PUT', data)).then(checkResponse);

export const resolveTask = (id: number): Promise<Task> =>
  fetch(`${BASE}/${id}/resolve`, { method: 'PATCH', headers: authHeaders() }).then(checkResponse);

export const reorderTasks = (orderedIds: number[]): Promise<void> =>
  fetch(`${BASE}/reorder`, jsonRequest('PATCH', { orderedIds })).then(checkResponse);

export const deleteTask = (id: number): Promise<void> =>
  fetch(`${BASE}/${id}`, { method: 'DELETE', headers: authHeaders() }).then(checkResponse);

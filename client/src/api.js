const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function handleResponse(res) {
  if (!res.ok) {
    let msg = "Request failed";
    try {
      const data = await res.json();
      msg = data?.message || msg;
    } catch (_) {}
    throw new Error(msg);
  }
  return res.json();
}

export async function fetchIssues() {
  const res = await fetch(`${BASE_URL}/api/issues`);
  return handleResponse(res);
}

export async function updateIssue(id, payload) {
  const res = await fetch(`${BASE_URL}/api/issues/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function deleteIssue(id) {
  const res = await fetch(`${BASE_URL}/api/issues/${id}`, { method: "DELETE" });
  return handleResponse(res);
}
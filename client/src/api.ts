const API = import.meta.env.VITE_API_URL;

export async function getDepartments() {
  const response = await fetch(`${API}/departments`);
  const data = await response.json();
  return data;
}

export async function getUserProfiles() {
  const response = await fetch(`${API}/userProfile`);
  const data = await response.json();
  return data;
}

export async function createUser(data: any) {
  await fetch(`${API}/userProfile`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function createDepartment(data: any) {
  await fetch(`${API}/departments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

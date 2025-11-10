const BASE_URL = "http://localhost:3000/api";

export async function getStudents() {
  const res = await fetch(`${BASE_URL}/students`);
  return res.json();
}

export async function createStudent(payload) {
  const res = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function updateStudent(id, payload) {
  const res = await fetch(`${BASE_URL}/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function deleteStudent(id) {
  const res = await fetch(`${BASE_URL}/students/${id}`, { method: "DELETE" });
  return res.json();
}

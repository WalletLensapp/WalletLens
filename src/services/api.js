export async function getDashboard() {
  const res = await fetch("http://localhost:3001/api/dashboard");
  if (!res.ok) {
    throw new Error("Failed to load dashboard");
  }
  return await res.json();
}

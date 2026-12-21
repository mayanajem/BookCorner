const baseURL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";

/** @param {object | null} body */
export async function request(path, method = "GET", body = null, token = "") {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  let response;
  let data;
  try {
    response = await fetch(baseURL + "/api" + path, {
      method, headers, body: body ? JSON.stringify(body) : undefined, signal: controller.signal,
    });
    data = await response.json();
  } catch {
    throw new Error("Could not reach BookCorner. Check your connection and try again.");
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const error = new Error(data.error || "Please try again.");
    error.status = response.status;
    throw error;
  }
  return data;
}

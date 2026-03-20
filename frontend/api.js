const BASE_URL = "http://localhost:5000";

async function shortenUrl(originalUrl) {
  const res = await fetch(`${BASE_URL}/shorten`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ originalUrl })
  });

  if (!res.ok) {
    throw new Error("Failed to shorten URL");
  }

  return await res.json();
}

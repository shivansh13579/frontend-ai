// const BASE_URL = "http://127.0.0.1:8000/api/v1";
const BASE_URL = import.meta.env.VITE_API_URL;

export const generateScript = async (data) => {
  const url = `${BASE_URL}/script/generate`;
  console.log("url", url);
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to generate script");
  }

  return response.json();
};

export const getHistory = async () => {
  const response = await fetch(`${BASE_URL}/history/`);

  if (!response.ok) {
    throw new Error("Failed to fetch history");
  }

  return response.json();
};

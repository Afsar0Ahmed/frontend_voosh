import axios from "axios";

const API_BASE = process.env.REACT_APP_BACKEND_URL;

// 🔴 Safety check (very important)
if (!API_BASE) {
  console.error(
    "❌ REACT_APP_BACKEND_URL is not defined. Check your .env file."
  );
}

// Create axios instance (clean + reusable)
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 seconds
});

// --------------------
// Chat APIs
// --------------------

export const sendChat = async (sessionId, prompt) => {
  try {
    const res = await api.post("/chat", {
      sessionId,
      prompt,
    });
    return res.data;
  } catch (error) {
    console.error("❌ sendChat error:", error.response?.data || error.message);
    return {
      answer: "⚠️ Unable to reach server. Please try again.",
    };
  }
};

export const getHistory = async (sessionId) => {
  try {
    const res = await api.get(`/history/${sessionId}`);
    return res.data;
  } catch (error) {
    console.error("❌ getHistory error:", error.response?.data || error.message);
    return { history: [] };
  }
};

export const deleteHistory = async (sessionId) => {
  try {
    const res = await api.delete(`/history/${sessionId}`);
    return res.data;
  } catch (error) {
    console.error(
      "❌ deleteHistory error:",
      error.response?.data || error.message
    );
    return { message: "Failed to reset history" };
  }
};

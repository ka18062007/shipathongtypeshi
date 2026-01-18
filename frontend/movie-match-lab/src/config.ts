// API Configuration
// Use the external IP for production/server access
export const API_BASE_URL = "http://46.62.212.133:8001";

export const API_ENDPOINTS = {
  upload: `${API_BASE_URL}/api/upload`,
  results: (sessionId: string) => `${API_BASE_URL}/api/results/${sessionId}`,
  characters: `${API_BASE_URL}/api/characters`,
  health: `${API_BASE_URL}/api/health`,
};


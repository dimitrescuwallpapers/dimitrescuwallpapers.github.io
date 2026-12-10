/**
 * API client for interacting with the standalone Dimitrescu Wallpapers backend.
 */

const getApiBaseUrl = (): string => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "");
  }
  // Default to localhost in development, or the production API URL
  return process.env.NODE_ENV === "production"
    ? "https://dimitrescuwallpapers-api.vercel.app"
    : "http://localhost:4000";
};

export const API_BASE_URL = getApiBaseUrl();

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  createdAt: string;
  image: string | null;
}

export interface AuthUserProfile {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
}

export const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("auth_token");
};

export const setAuthToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("auth_token", token);
};

export const clearAuthToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("auth_token");
};

/**
 * Fetch all public reviews
 */
export async function fetchReviews(): Promise<ReviewItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/reviews`, {
      method: "GET",
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch reviews: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.error("Error fetching reviews from API:", err);
    return [];
  }
}

/**
 * Check if the currently authenticated user has already submitted a review
 */
export async function checkUserReview(): Promise<{
  hasReview: boolean;
  review: Partial<ReviewItem> | null;
}> {
  const token = getAuthToken();
  if (!token) {
    return { hasReview: false, review: null };
  }

  const res = await fetch(`${API_BASE_URL}/api/reviews/check`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    if (res.status === 401) {
      clearAuthToken();
    }
    throw new Error("Failed to check review status");
  }

  return await res.json();
}

/**
 * Submit a new review
 */
export async function submitReview(data: {
  name: string;
  role: string;
  review: string;
  rating: number;
}): Promise<{
  ok: boolean;
  status: number;
  data?: any;
  error?: string;
  retryAfter?: number;
  securityAlert?: boolean;
}> {
  const token = getAuthToken();
  if (!token) {
    return { ok: false, status: 401, error: "Please log in to submit a review." };
  }

  const res = await fetch(`${API_BASE_URL}/api/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      error: json.error || "Failed to submit review",
      retryAfter: json.retryAfter,
      securityAlert: json.securityAlert,
    };
  }

  return { ok: true, status: res.status, data: json };
}

/**
 * Get profile of current logged-in user
 */
export async function getCurrentUser(): Promise<AuthUserProfile | null> {
  const token = getAuthToken();
  if (!token) return null;

  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      clearAuthToken();
      return null;
    }

    const data = await res.json();
    return data.user || null;
  } catch {
    return null;
  }
}

/**
 * Returns OAuth authorization URL on the backend
 */
export function getOAuthLoginUrl(provider: "google" | "github" | "discord"): string {
  return `${API_BASE_URL}/api/auth/${provider}`;
}

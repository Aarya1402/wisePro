import { BASIC_URL } from "../config/api";

/**
 * Internal helper for user API calls
 */
const userFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASIC_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...options,
    ...(options.body && { body: JSON.stringify(options.body) }),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || "Request failed");
  }

  return res.json();
};

/* ---------------- GET USER ---------------- */
export const getUser = () => {
  return userFetch("/api/auth/getuser");
};

/* ---------------- PATCH USER ---------------- */
export const updateUser = (payload) => {
  console.log(payload)
  return userFetch("/api/auth/update", {
    method: "PATCH",
    body: payload,
  });
};

/* ---------------- DELETE USER ---------------- */
export const deleteUser = () => {
  return userFetch("/api/auth/delete", {
    method: "DELETE",
  });
};

export const changePassword = (payload) => {
  return userFetch("/api/auth/change-password", {
    method: "PATCH",
    body: payload,
  });
};

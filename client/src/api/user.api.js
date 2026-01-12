import { apiClient } from "../lib/axios";

/**
 * Internal helper for user API calls using axios
 */
const userRequest = async (endpoint, { method = "GET", body } = {}) => {
  try {
    const res = await apiClient({
      url: endpoint,
      method,
      data: body,
    });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || "Request failed";
    throw new Error(message);
  }
};

/* ---------------- GET USER ---------------- */
export const getUser = () => {
  return userRequest("/api/auth/getuser");
};

/* ---------------- PATCH USER ---------------- */
export const updateUser = (payload) => {
  return userRequest("/api/auth/update", {
    method: "PATCH",
    body: payload,
  });
};

/* ---------------- DELETE USER ---------------- */
export const deleteUser = () => {
  return userRequest("/api/auth/delete", {
    method: "DELETE",
  });
};

export const changePassword = (payload) => {
  return userRequest("/api/auth/change-password", {
    method: "PATCH",
    body: payload,
  });
};

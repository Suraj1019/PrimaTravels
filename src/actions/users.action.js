const SERVER = import.meta.env.VITE_API_URL;
import axios from "axios"

const createNewUser = async (formData) => {
  try {
    let token = localStorage.getItem("prima_session");
    if (!token) throw new Error("Token not found");

    let response = await axios.post(`${SERVER}/admin/new`, formData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) throw new Error("Unauthorized user");
    if (response.status === 409) throw new Error("Email already exists!");

    return response.data?.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create new user");
  }
};

const fetchAllAdminUsers = async (pageNumber) => {
  try {
    let token = localStorage.getItem("prima_session");
    if (!token) throw new Error("Token not found");

    let response = await axios.get(`${SERVER}/admin/list/${pageNumber}`, {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) throw new Error("Unauthorized user");

    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error(error.response?.data?.message || "Failed to fetch users list!");
  }
};

const deleteAdminUser = async (id) => {
  try {
    let token = localStorage.getItem("prima_session");
    if (!token) throw new Error("Token not found");

    let response = await axios.delete(`${SERVER}/admin/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) throw new Error("Unauthorized user");

    return response.data?.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete user");
  }
};

const fetchUserDetailsById = async (id) => {
  try {
    let token = localStorage.getItem("prima_session");
    if (!token) throw new Error("Token not found");

    let response = await axios.get(`${SERVER}/admin/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) throw new Error("Unauthorized user");

    return response.data?.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch user details");
  }
};

const updateUserDetailsById = async (id, formData) => {
  try {
    let token = localStorage.getItem("prima_session");
    if (!token) throw new Error("Token not found");

    let response = await axios.patch(`${SERVER}/admin/${id}`, formData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) throw new Error("Unauthorized user");

    return response.data?.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update user");
  }
};


export {
  createNewUser,
  fetchAllAdminUsers,
  deleteAdminUser,
  fetchUserDetailsById,
  updateUserDetailsById,
};

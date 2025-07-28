const SERVER = import.meta.env.VITE_API_URL;
import axios from "axios"

const fetchRoles = async () => {
  try {
    let token = localStorage.getItem("prima_session");

    if (!token) {
      throw new Error("Token not found");
    }

    let response = await axios.get(`${SERVER}/roles/all`, {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        Authorization: `Bearer ${token}`
      },
      withCredentials: true,
    });
    console.log(response);
    

    if (response.status === 401 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    return response.data?.data;
  } catch (error) {
    console.error("Error fetching roles:", error.response?.data?.message || error.message);
    throw new Error(error.response?.data?.message || "Failed to fetch roles");
  }
};



const addRole = async (payload) => {
  if (!payload) {
    throw new Error("Payload not found");
  }

  let token = localStorage.getItem("prima_session");
  if (!token) {
    throw new Error("Token not found");
  }

  try {
    let response = await axios.post(`${SERVER}/roles/add`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    return response.data; // Return response data if needed
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

const getRoleById = async (id) => {
  try {
    let response = await axios.get(`${SERVER}/roles/details/${id}`, {
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    return response.data?.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

const updateRole = async (props, id) => {
  let token = localStorage.getItem("prima_session");
  if (!token) {
    throw new Error("Token not found");
  }

  try {
    let response = await axios.patch(`${SERVER}/roles/${id}`, props, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

const deleteRole = async (id) => {
  let token = localStorage.getItem("prima_session");
  if (!token) {
    throw new Error("Token not found");
  }

  try {
    let response = await axios.delete(`${SERVER}/roles/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    if (response.status === 401 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};


export { fetchRoles, addRole, getRoleById, updateRole, deleteRole };

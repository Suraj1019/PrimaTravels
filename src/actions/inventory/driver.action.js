const SERVER = import.meta.env.VITE_API_URL;
import axios from "axios"

const createNewDriver = async (formdata) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.post(`${SERVER}/inventory/newDriver`, formdata, {
            headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${token}`
            },
            withCredentials: true,
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        return response.data?.data;
    } catch (error) {
        console.error("Error fetching roles:", error.response?.data?.message || error.message);
        throw new Error(error.response?.data?.message || "Failed to fetch roles");
    }
};

const getDriversList = async (page, limit, query) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.get(`${SERVER}/inventory/drivers?page=${page}&limit=${limit}&query=${query}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            withCredentials: true,
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        return response.data;
    } catch (error) {
        console.error("Error fetching roles:", error.response?.data?.message || error.message);
        throw new Error(error.response?.data?.message || "Failed to fetch roles");
    }
}
const getDriverDetails = async (id) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.get(`${SERVER}/inventory/driver/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            withCredentials: true,
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        return response.data;
    } catch (error) {
        console.error("Error fetching roles:", error.response?.data?.message || error.message);
        throw new Error(error.response?.data?.message || "Failed to fetch roles");
    }
}

const updateDriverDetails = async (id, formdata) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.patch(`${SERVER}/inventory/driver/${id}`, formdata, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            },
            withCredentials: true,
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        return response.data;
    } catch (error) {
        console.error("Error fetching roles:", error.response?.data?.message || error.message);
        throw new Error(error.response?.data?.message || "Failed to fetch roles");
    }
}


export {
    createNewDriver,
    getDriversList,
    getDriverDetails,
    updateDriverDetails
};
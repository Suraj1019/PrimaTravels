const SERVER = import.meta.env.VITE_API_URL;
import axios from "axios"

const createNewVendor = async (formdata) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.post(`${SERVER}/inventory/newVendor`, formdata, {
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

const getVendorsList = async (page, limit, query) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.get(`${SERVER}/inventory/vendors?page=${page}&limit=${limit}&query=${query}`, {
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
const getVendorDetails = async (id) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.get(`${SERVER}/inventory/vendor/${id}`, {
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

const updateVendorDetails = async (id, formdata) => {
    try {
        let token = localStorage.getItem("prima_session");

        if (!token) {
            throw new Error("Token not found");
        }
        let response = await axios.patch(`${SERVER}/inventory/vendor/${id}`, formdata, {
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
    createNewVendor,
    getVendorsList,
    getVendorDetails,
    updateVendorDetails
};
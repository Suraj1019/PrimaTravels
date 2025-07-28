const SERVER = import.meta.env.VITE_API_URL;

//vehicle
const postNewVehicleSegment = async (formData) => {
    try {
        let response = await fetch(`${SERVER}/management/vehicle-segment`, {
            method: "POST",
            body: formData
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in postNewVehicleSegment:", error.message);
        throw new Error(error.message);
    }
};

const fetchAllVehiclesList = async () => {
    try {
        let response = await fetch(`${SERVER}/management/vehicle-segments`);

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}

const editAVehicleSegment = async (formData, id) => {
    try {

        console.log(id)
        let response = await fetch(`${SERVER}/management/vehicle-segment/${id}`, {
            method: "PATCH",
            body: formData
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
};


const deleteAVehicleSegment = async (id) => {
    try {

        console.log(id)
        let response = await fetch(`${SERVER}/management/vehicle-segment/${id}`, {
            method: "DELETE"
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}

const fetchOneVehicleSegment = async (id) => {
    try {
        let response = await fetch(`${SERVER}/management/vehicle-segment/${id}`);

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}


//packages===================================
const postNewPackage = async (formData) => {
    try {
        let response = await fetch(`${SERVER}/management/package`, {
            method: "POST",
            body: formData
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getOnePackage = async (id) => {
    try {
        const response = await fetch(`${SERVER}/management/package?id=${id}`);
        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}

const updatePackage = async (formData) => {
    try {
        let response = await fetch(`${SERVER}/management/package`, {
            method: "PATCH",
            body: formData
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
};

const fetchAllPackages = async (search, category, packageType, page = 1, limit = 10) => {
    try {
        const queryParams = new URLSearchParams({
            ...(category && { category }),
            ...(packageType && { packageType }),
            ...(search && { search }),
            page,
            limit,
        });

        const response = await fetch(`${SERVER}/management/packages?${queryParams}`);

        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            const errorResponse = await response.json();
            throw new Error(errorResponse.message || "Failed to fetch data");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in getAllPackages:", error.message);
        throw error; // Re-throw the error for the caller to handle
    }
};

const deleteOnePackage = async (id) => {
    try {
        const response = await fetch(`${SERVER}/management/package/${id}`, {
            method: "DELETE"
        });
        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}

//taxes
const getAllTaxes = async (query) => {
    try {
        const response = await fetch(`${SERVER}/management/tax?search=${query}`);
        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}

const addNewTax = async (formData) => {
    try {
        const response = await fetch(`${SERVER}/management/tax`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (response.status === 409) {
            throw new Error("Document already exists");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}

const editATax = async (formData, id) => {
    try {
        const response = await fetch(`${SERVER}/management/tax/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (response.status === 409) {
            throw new Error("Document already exists");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}

const deleteATax = async (id) => {
    try {
        const response = await fetch(`${SERVER}/management/tax/${id}`, {
            method: "DELETE"
        });
        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message);
    }
}


export {
    postNewVehicleSegment, fetchAllVehiclesList, editAVehicleSegment, fetchOneVehicleSegment, deleteAVehicleSegment, postNewPackage, fetchAllPackages, updatePackage, getOnePackage, deleteOnePackage,
    addNewTax, editATax, deleteATax, getAllTaxes
}
const SERVER = import.meta.env.VITE_API_URL;

const fetchVehicleForBookingResults = async (body) => {
    try {
        let response = await fetch(`${SERVER}/management/find`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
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
    fetchVehicleForBookingResults
}
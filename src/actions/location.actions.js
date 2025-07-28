const SERVER = import.meta.env.VITE_API_URL;

const fetchSuggestions = async (input, filter) => {
    try {
        const response = await fetch(
            `${SERVER}/management/getplacesuggestions?input=${input}&filter=${filter}`
        );
        if (response.status === 401 || response.status === 403) {
            throw new Error("Unauthorized user");
        }

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching suggestions:", error);
        return [];
    }
};

export { fetchSuggestions };
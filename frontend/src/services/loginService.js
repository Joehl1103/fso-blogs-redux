import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const login = async (credentials) => {
    const response = await axios.post(
        `${BASE_URL}/api/login`,
        credentials,
    );
    return response.data;
};

export default { login };

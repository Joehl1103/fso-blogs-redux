import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const login = async (credentials) => {
    console.log(import.meta.env.VITE_API_BASE_URL)
    console.log('credentials',credentials)
    const response = await axios.post(
        `${BASE_URL}/api/login`,
        credentials,
    );
    console.log('response',response)
    return response.data;
};

export default { login };

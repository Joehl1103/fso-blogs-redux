import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const getUsers = async () => {
    const request = axios.get(`${BASE_URL}/api/users`);
    return request.then((response) => response.data);
};

export default { getUsers };

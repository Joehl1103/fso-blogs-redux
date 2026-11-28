import axios from "axios";

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (
            error.response &&
                (error.response.status === 401 || error.response.status === 403)
        ) {
            localStorage.removeItem('loggedinUser');

        }
        return Promise.reject(error);
    },
);

const getAll = async () => {
    const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL ?? ""}/api/blogs`,
    );
    return response.data
};

const createBlog = async (blogInfo, token) => {
    const config = {
        headers: { Authorization: token },
    };
    try {
        const response = await axios.post(
            `${import.meta.env.VITE_API_BASE_URL ?? ""}/api/blogs`,
            blogInfo,
            config,
        );
        return response.data;
    } catch (e) {
        console.error('Failed to create blog:', e);
    }
};

const deleteBlog = async (id, token) => {
    const config = {
        headers: { Authorization: token },
    };
    try {
        const response = await axios.delete(
            `${import.meta.env.VITE_API_BASE_URL ?? ""}/api/blogs/${id}`,
            config,
        );
        return response.data;
    } catch (e) {
        console.error('Failed to delete blog:', e);
    }
};

// todo add token to every updateBlog
const updateBlog = async (blogObject, id, token) => {
    const config = {
        headers: { Authorization: token },
    };
    try {
        const response = await axios.put(
            `${import.meta.env.VITE_API_BASE_URL ?? ""}/api/blogs/${id}`,
            blogObject,
            config,
        );
        return response.data;
    } catch (e) {
        console.error('Failed to update blog:', e);
    }
};

export default { getAll, createBlog, deleteBlog, updateBlog };

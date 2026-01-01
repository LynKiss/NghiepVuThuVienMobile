// utils/axiosClient.js
import axios from 'axios';
import Cookies from 'js-cookie';

const axiosClient = axios.create({
    baseURL: '/api'
});

// ✅ Gắn token tự động vào tất cả request
axiosClient.interceptors.request.use(
    (config) => {
        const token = Cookies.get('token'); // 🔹 Đọc token từ cookies
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            console.warn('⚠️ Không tìm thấy token trong cookies!');
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosClient;

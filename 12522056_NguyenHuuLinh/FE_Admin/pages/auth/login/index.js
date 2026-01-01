import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import Cookies from 'js-cookie';

const Login = () => {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const callbackUrl = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('callbackUrl') || '/' : '/';

    // 🔹 Kiểm tra nếu đã có token trong cookies thì tự động chuyển hướng
    useEffect(() => {
        const token = Cookies.get('token');
        console.log('🔹 Kiểm tra token trong Cookies:', token);

        if (token) {
            console.log('✅ Token hợp lệ, chuyển hướng về:', callbackUrl);
            router.replace(callbackUrl);
        }
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!username || !password) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await axios.post('http://localhost:3001/api/auth/login', {
                email: username, // Gửi đúng key mà backend mong đợi
                password
            });
            console.log('🔹 Phản hồi từ server:', response.data);

            if (response.status === 200) {
                const { token } = response.data;
                if (!token) throw new Error('Token không hợp lệ');

                // 🔹 Lưu token vào Cookies thay vì localStorage
                Cookies.set('token', token, { expires: 1, path: '/' });

                console.log('🔹 Token đã lưu vào Cookies:', Cookies.get('token'));

                // ✅ Chuyển hướng về trang chính hoặc `callbackUrl`
                router.replace(callbackUrl);

                // 🔄 Reload lại trang để Middleware nhận diện token mới
                setTimeout(() => {
                    window.location.reload();
                }, 500);
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Đăng nhập thất bại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleLogin} style={styles.form}>
                <h2 style={styles.title}>Đăng Nhập</h2>
                <input type="text" placeholder="Tên đăng nhập" value={username} onChange={(e) => setUsername(e.target.value)} style={styles.input} autoFocus />
                <input type="password" placeholder="Mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />
                {error && <div style={styles.error}>{error}</div>}
                <button type="submit" style={styles.button} disabled={loading}>
                    {loading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
                </button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        animation: 'backgroundAnimation 10s ease infinite',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    form: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 8px 16px rgba(0,0,0,0.25)',
        width: '320px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        animation: 'fadeIn 1s ease'
    },
    title: {
        marginBottom: '24px',
        color: '#333',
        fontSize: '24px',
        fontWeight: '600',
        textAlign: 'center',
        letterSpacing: '1.2px',
        textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        marginBottom: '16px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '16px',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        outline: 'none',
        boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)'
    },
    button: {
        width: '100%',
        padding: '12px 16px',
        backgroundColor: '#667eea',
        color: 'white',
        fontSize: '16px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background-color 0.3s, box-shadow 0.3s',
        boxShadow: '0 4px 8px rgba(102,126,234,0.4)'
    },
    error: {
        color: 'red',
        marginBottom: '16px',
        fontSize: '14px',
        fontWeight: '600',
        textAlign: 'center'
    },
    '@keyframes backgroundAnimation': {
        '0%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
        '100%': { backgroundPosition: '0% 50%' }
    },
    '@keyframes fadeIn': {
        '0%': { opacity: 0, transform: 'translateY(-20px)' },
        '100%': { opacity: 1, transform: 'translateY(0)' }
    }
};

export default Login;

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import Cookies from 'js-cookie'; // ✅ Import thư viện js-cookie
import { LayoutProvider } from '../layout/context/layoutcontext';
import Layout from '../layout/layout';
import 'primereact/resources/primereact.css';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import '../styles/layout/layout.scss';
import '../styles/demo/Demos.scss';
import '../pages/index/Chi_tiet_DH/OrderDetailModal.css';

import '@fortawesome/fontawesome-free/css/all.min.css';

export default function MyApp({ Component, pageProps }) {
    const router = useRouter();
    const isAuthPage = router.pathname.startsWith('/auth');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = Cookies.get('token'); // Lấy token từ cookie
        if (!token && !isAuthPage) {
            router.replace('/auth/login'); // Điều hướng về trang đăng nhập nếu không có token và không phải trang đăng nhập
        } else {
            axios.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : ''; // Cập nhật axios header nếu có token
        }
        setLoading(false); // Sau khi xử lý, dừng trạng thái loading
    }, [router.pathname, isAuthPage]); // Chạy lại khi đường dẫn thay đổi

    // Tránh render các phần tử khi đang trong quá trình tải lại trang
    if (loading) return <div>Loading...</div>;

    return (
        <LayoutProvider>
            {isAuthPage ? (
                <Component {...pageProps} />
            ) : Component.getLayout ? (
                <>{Component.getLayout(<Component {...pageProps} />)}</>
            ) : (
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            )}
        </LayoutProvider>
    );
}

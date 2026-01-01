import React, { useState, useEffect } from 'react';
import axiosClient from '../../../utils/axiosClient';

const StatisticalPage = () => {
    const [muonTraStats, setMuonTraStats] = useState({ so_luot_muon: 0, so_luot_tra: 0 });
    const [rankingFavorites, setRankingFavorites] = useState([]);
    const [rankingOverall, setRankingOverall] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [muonTraRes, favoritesRes, overallRes] = await Promise.all([
                    axiosClient.get('http://localhost:3001/quan-ly/muon-tra-stats'),
                    axiosClient.get('http://localhost:3001/quan-ly/ranking/favorites'),
                    axiosClient.get('http://localhost:3001/quan-ly/ranking/overall')
                ]);

                setMuonTraStats(muonTraRes.data[0] || { so_luot_muon: 0, so_luot_tra: 0 });
                setRankingFavorites(favoritesRes.data);
                setRankingOverall(overallRes.data);
            } catch (error) {
                console.error('Lỗi khi tải dữ liệu:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);



    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px', fontSize: '18px' }}>Đang tải dữ liệu...</div>;
    }

    return (
        <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: '1.6' }}>
            <header style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                <h1 style={{ margin: 0, color: '#343a40', fontSize: '2.5em' }}>📊 Thống kê thư viện</h1>
                <p style={{ margin: '10px 0 0 0', color: '#6c757d' }}>Dữ liệu tổng quan về hoạt động mượn trả sách</p>
            </header>

            <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
                {/* Stats Cards */}
                <section style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '40px', flexWrap: 'wrap' }}>
                    <div style={{ backgroundColor: '#e8f5e8', padding: '20px', borderRadius: '8px', textAlign: 'center', minWidth: '150px', margin: '10px' }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>📖 Tổng mượn</h3>
                        <p style={{ fontSize: '2em', fontWeight: 'bold', margin: 0, color: '#2e7d32' }}>{muonTraStats.so_luot_muon}</p>
                    </div>
                    <div style={{ backgroundColor: '#ffebee', padding: '20px', borderRadius: '8px', textAlign: 'center', minWidth: '150px', margin: '10px' }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#c62828' }}>📚 Tổng trả</h3>
                        <p style={{ fontSize: '2em', fontWeight: 'bold', margin: 0, color: '#c62828' }}>{muonTraStats.so_luot_tra}</p>
                    </div>
                    <div style={{ backgroundColor: '#e3f2fd', padding: '20px', borderRadius: '8px', textAlign: 'center', minWidth: '150px', margin: '10px' }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#1565c0' }}>📂 Thể loại</h3>
                        <p style={{ fontSize: '2em', fontWeight: 'bold', margin: 0, color: '#1565c0' }}>0</p>
                    </div>
                </section>



                {/* Tables Section */}
                <section>
                    <h2 style={{ borderBottom: '2px solid #28a745', paddingBottom: '10px', color: '#28a745' }}>🏆 Bảng xếp hạng</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '20px', marginTop: '20px' }}>
                        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #dee2e6' }}>
                            <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Người dùng yêu thích sách</h3>
                            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa' }}>
                                            <th style={{ padding: '12px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold' }}>🏅 Rank</th>
                                            <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6', fontWeight: 'bold' }}>👤 Tên người dùng</th>
                                            <th style={{ padding: '12px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold' }}>❤️ Lượt thích</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rankingFavorites.map((item, index) => (
                                            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white' }}>
                                                <td style={{ padding: '12px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold' }}>{item.rank}</td>
                                                <td style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>{item.ten_nguoi_dung}</td>
                                                <td style={{ padding: '12px', textAlign: 'center', border: '1px solid #dee2e6' }}>{item.favorite_count}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #dee2e6' }}>
                            <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Xếp hạng tổng thể</h3>
                            <div style={{ maxHeight: '400px', overflowY: 'auto', overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa' }}>
                                            <th style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold', fontSize: '12px' }}>🏅 Rank</th>
                                            <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #dee2e6', fontWeight: 'bold', fontSize: '12px' }}>👤 Tên</th>
                                            <th style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold', fontSize: '12px' }}>📖 Mượn</th>
                                            <th style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold', fontSize: '12px' }}>❤️ Thích</th>
                                            <th style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold', fontSize: '12px' }}>💰 Phạt</th>
                                            <th style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold', fontSize: '12px' }}>⭐ Điểm</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rankingOverall.map((item, index) => (
                                            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white' }}>
                                                <td style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontWeight: 'bold', fontSize: '12px' }}>{item.rank}</td>
                                                <td style={{ padding: '8px', textAlign: 'left', border: '1px solid #dee2e6', fontSize: '12px' }}>{item.ten_nguoi_dung}</td>
                                                <td style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontSize: '12px' }}>{item.borrow_count}</td>
                                                <td style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontSize: '12px' }}>{item.favorite_count}</td>
                                                <td style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontSize: '12px' }}>{item.total_penalty}</td>
                                                <td style={{ padding: '8px', textAlign: 'center', border: '1px solid #dee2e6', fontSize: '12px' }}>{item.total_score}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default StatisticalPage;

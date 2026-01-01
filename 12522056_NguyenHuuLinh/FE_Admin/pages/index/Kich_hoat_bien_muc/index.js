'use client';
import React, { useEffect, useState } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { styles } from './styles';
import KichHoatModal from './components/KichHoatModal';

export default function BienMucList() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState('');
    const [trangThai, setTrangThai] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [showDetail, setShowDetail] = useState(false);
    const [detailData, setDetailData] = useState(null);
    const [sortField, setSortField] = useState('');
    const [sortOrder, setSortOrder] = useState('asc');

    const fetchData = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams({
                page: page.toString(),
                limit: '10',
                search,
                trang_thai: trangThai,
                sort_field: sortField,
                sort_order: sortOrder
            });
            const res = await axiosClient.get(`/bienmuc/full?${params}`);
            setList(res.data.data || []);
            setTotal(res.data.total || 0);
            setTotalPages(res.data.totalPages || 1);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSort = (field) => {
        const newOrder = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc';
        setSortField(field);
        setSortOrder(newOrder);
        setPage(1);
    };

    const handleDelete = async (maBienMuc) => {
        if (!confirm('Bạn có chắc muốn xóa biên mục này?')) return;
        try {
            await axiosClient.delete(`/bienmuc/${maBienMuc}`);
            alert('Xóa thành công');
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Lỗi khi xóa');
        }
    };

    const handleDetail = async (maBienMuc) => {
        try {
            const res = await axiosClient.get(`/bienmuc/${maBienMuc}/full`);
            setDetailData(res.data);
            setShowDetail(true);
        } catch (err) {
            console.error(err);
            alert('Lỗi khi lấy chi tiết');
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, search, trangThai, sortField, sortOrder]);

    useEffect(() => {
        if (showModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showModal]);

    return (
        <div style={styles.page}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={styles.header}>📚 Danh sách biên mục sách</h2>
            </div>

            {/* Bộ lọc */}
            <div style={styles.filterContainer}>
                <input type="text" placeholder="Tìm kiếm theo tiêu đề hoặc ISBN..." value={search} onChange={(e) => setSearch(e.target.value)} style={styles.searchInput} />
                <select value={trangThai} onChange={(e) => setTrangThai(e.target.value)} style={styles.selectInput}>
                    <option value="">Tất cả trạng thái</option>
                    <option value="nhap_lieu">📝 Nhập liệu</option>
                    <option value="cho_duyet">⌛ Chờ duyệt</option>
                    <option value="kich_hoat">✅ Kích hoạt</option>
                </select>
                <button
                    onClick={() => {
                        setPage(1);
                        fetchData();
                    }}
                    style={styles.btnFilter}
                >
                    🔍 Lọc
                </button>
            </div>

            {/* Thông tin tổng quan */}
            <div style={styles.statsContainer}>
                <span>Tổng: {total} biên mục</span>
                <span>
                    Trang {page}/{totalPages}
                </span>
            </div>

            {loading ? (
                <div style={styles.loading}>Đang tải...</div>
            ) : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Bìa</th>
                                <th style={{ ...styles.th, cursor: 'pointer' }} onClick={() => handleSort('tieu_de')}>
                                    Nhan đề {sortField === 'tieu_de' && (sortOrder === 'asc' ? '↑' : '↓')}
                                </th>
                                <th style={styles.th}>Danh mục</th>
                                <th style={{ ...styles.th, cursor: 'pointer' }} onClick={() => handleSort('nam_xuat_ban')}>
                                    Năm XB {sortField === 'nam_xuat_ban' && (sortOrder === 'asc' ? '↑' : '↓')}
                                </th>
                                <th style={styles.th}>Trạng thái</th>
                                <th style={styles.th}>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {list.map((sach) => (
                                <tr key={sach.ma_bien_muc} style={styles.tr}>
                                    <td style={styles.td}>
                                        <img src={sach.hinh_bia} alt="cover" style={styles.coverImageSmall} />
                                    </td>
                                    <td style={styles.td}>
                                        <div style={styles.titleCell}>
                                            <b>{sach.tieu_de}</b>
                                            {sach.isbn && <div style={styles.isbn}>ISBN: {sach.isbn}</div>}
                                            <div style={styles.author}>{Array.isArray(sach.tac_gia) ? sach.tac_gia.join(', ') : sach.tac_gia || 'Chưa có tác giả'}</div>
                                        </div>
                                    </td>
                                    <td style={styles.td}>{sach.ten_danh_muc || '-'}</td>
                                    <td style={styles.td}>{sach.nam_xuat_ban || '-'}</td>
                                    <td style={styles.td}>
                                        <span
                                            style={{
                                                ...styles.statusBadge,
                                                backgroundColor: sach.trang_thai === 'kich_hoat' ? '#4CAF50' : sach.trang_thai === 'cho_duyet' ? '#FF9800' : '#2196F3'
                                            }}
                                        >
                                            {sach.trang_thai === 'kich_hoat' ? '✅ Kích hoạt' : sach.trang_thai === 'cho_duyet' ? '⌛ Chờ duyệt' : '📝 Nhập liệu'}
                                        </span>
                                    </td>
                                    <td style={styles.td}>
                                        <div style={styles.actionButtons}>
                                            <button style={styles.btnDetail} onClick={() => handleDetail(sach.ma_bien_muc)}>
                                                🔍 Chi tiết
                                            </button>
                                            {sach.trang_thai !== 'kich_hoat' && (
                                                <>
                                                    <button
                                                        style={styles.btnActive}
                                                        onClick={() => {
                                                            setSelected(sach);
                                                            setShowModal(true);
                                                        }}
                                                    >
                                                        ⚙️ Kích hoạt
                                                    </button>
                                                    <button style={styles.btnDelete} onClick={() => handleDelete(sach.ma_bien_muc)}>
                                                        🗑️ Xóa
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Phân trang */}
            {totalPages > 1 && (
                <div style={styles.pagination}>
                    <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} style={styles.pageBtn}>
                        ‹ Trước
                    </button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
                        return (
                            <button
                                key={pageNum}
                                onClick={() => setPage(pageNum)}
                                style={{
                                    ...styles.pageBtn,
                                    ...(page === pageNum ? styles.pageBtnActive : {})
                                }}
                            >
                                {pageNum}
                            </button>
                        );
                    })}
                    <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} style={styles.pageBtn}>
                        Sau ›
                    </button>
                </div>
            )}

            {/* Modal kích hoạt */}
            {showModal && (
                <KichHoatModal
                    sach={selected}
                    onClose={() => setShowModal(false)}
                    onSuccess={() => {
                        setShowModal(false);
                        fetchData();
                    }}
                />
            )}

            {/* Modal chi tiết */}
            {showDetail && detailData && (
                <div style={styles.modalOverlay}>
                    <div style={{ ...styles.modal, maxWidth: '900px', maxHeight: '90vh', overflow: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ margin: 0, color: '#2c3e50' }}>📖 Chi tiết biên mục</h3>
                            <button
                                onClick={() => setShowDetail(false)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    fontSize: '24px',
                                    cursor: 'pointer',
                                    color: '#666',
                                    padding: '0',
                                    lineHeight: 1
                                }}
                            >
                                ×
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                                <div style={{ flex: '0 0 180px' }}>
                                    <img
                                        src={detailData.hinh_bia}
                                        alt="cover"
                                        style={{
                                            width: '100%',
                                            height: '240px',
                                            objectFit: 'cover',
                                            borderRadius: '8px',
                                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                            border: '1px solid #ddd'
                                        }}
                                    />
                                </div>

                                <div style={{ flex: 1 }}>
                                    <h4 style={{ margin: '0 0 12px 0', color: '#2c3e50', fontSize: '18px', lineHeight: 1.3 }}>{detailData.tieu_de}</h4>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px', fontSize: '13px', marginBottom: '12px' }}>
                                        <div>
                                            <strong>Tác giả:</strong> {Array.isArray(detailData.tac_gia) ? detailData.tac_gia.join(', ') : detailData.tac_gia || 'Chưa có tác giả'}
                                        </div>
                                        {detailData.isbn && (
                                            <div>
                                                <strong>ISBN:</strong> {detailData.isbn}
                                            </div>
                                        )}
                                        <div>
                                            <strong>Năm XB:</strong> {detailData.nam_xuat_ban || 'Không có'}
                                        </div>
                                        <div>
                                            <strong>Nhà XB:</strong> {detailData.nha_xuat_ban || 'Không có'}
                                        </div>
                                        <div>
                                            <strong>Số trang:</strong> {detailData.so_trang || 'Không có'}
                                        </div>
                                        <div>
                                            <strong>Ngôn ngữ:</strong> {detailData.ngon_ngu || 'Không có'}
                                        </div>
                                        <div>
                                            <strong>Danh mục:</strong> {detailData.ten_danh_muc || 'Không có'}
                                        </div>
                                        <div>
                                            <span
                                                style={{
                                                    padding: '2px 6px',
                                                    borderRadius: '8px',
                                                    color: '#fff',
                                                    fontSize: '11px',
                                                    fontWeight: '500',
                                                    backgroundColor: detailData.trang_thai === 'kich_hoat' ? '#4CAF50' : detailData.trang_thai === 'cho_duyet' ? '#FF9800' : '#2196F3'
                                                }}
                                            >
                                                {detailData.trang_thai === 'kich_hoat' ? '✅ Kích hoạt' : detailData.trang_thai === 'cho_duyet' ? '⌛ Chờ duyệt' : '📝 Nhập liệu'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {detailData.tom_tat && (
                                <div>
                                    <h5 style={{ margin: '0 0 8px 0', color: '#2c3e50', fontSize: '14px' }}>📝 Tóm tắt</h5>
                                    <div
                                        style={{
                                            padding: '12px',
                                            backgroundColor: '#f8f9fa',
                                            borderRadius: '6px',
                                            border: '1px solid #e9ecef',
                                            lineHeight: 1.5,
                                            color: '#555',
                                            fontSize: '13px',
                                            maxHeight: '120px',
                                            overflow: 'auto'
                                        }}
                                    >
                                        {detailData.tom_tat}
                                    </div>
                                </div>
                            )}

                            {detailData.danh_sach_sach && detailData.danh_sach_sach.length > 0 && (
                                <div>
                                    <h5 style={{ margin: '0 0 8px 0', color: '#2c3e50', fontSize: '14px' }}>📚 Đầu sách ({detailData.danh_sach_sach.length})</h5>
                                    <div
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                                            gap: '8px',
                                            maxHeight: '150px',
                                            overflow: 'auto'
                                        }}
                                    >
                                        {detailData.danh_sach_sach.map((s, i) => (
                                            <div
                                                key={i}
                                                style={{
                                                    padding: '8px 12px',
                                                    border: '1px solid #e9ecef',
                                                    borderRadius: '6px',
                                                    backgroundColor: '#f8f9fa',
                                                    fontSize: '12px'
                                                }}
                                            >
                                                <div style={{ fontWeight: '500', marginBottom: '2px' }}>{s.ten_sach}</div>
                                                <div style={{ color: '#666' }}>{s.so_ban_sao} bản</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div style={styles.modalButtons}>
                            <button
                                style={{
                                    ...styles.btnSecondary,
                                    background: '#6c757d',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '8px',
                                    padding: '10px 20px',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontWeight: '500'
                                }}
                                onClick={() => setShowDetail(false)}
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

'use client';
import { useEffect, useState } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { styles } from './styles';

export default function QuanLyDatMuon() {
    const [list, setList] = useState([]);
    const [tab, setTab] = useState('cho_duyet');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(null);
    const [detail, setDetail] = useState({});
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const tabs = [
        { key: 'cho_duyet', label: 'Chờ duyệt' },
        { key: 'dang_muon', label: 'Đang mượn' }
    ];

    // 🔹 Lấy danh sách đặt mượn
    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await axiosClient.get('/dat_muon');
            setList(res.data);
        } catch (err) {
            console.error(err);
            setError('Không tải được dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    // 🔹 Lấy chi tiết đặt mượn khi click
    const fetchDetail = async (maDatMuon) => {
        setLoadingDetail(true);
        try {
            const res = await axiosClient.get(`/dat_muon/${maDatMuon}`);
            setDetail(res.data);
        } catch (err) {
            console.error(err);
            setDetail({});
        } finally {
            setLoadingDetail(false);
        }
    };

    // 🔹 Duyệt đặt mượn
    const approve = async (id) => {
        try {
            await axiosClient.put(`/dat-muon/${id}/approve`);
            alert('Duyệt đơn đặt mượn thành công!');
            setSelected(null);
            setDetail({});
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Duyệt đơn đặt mượn thất bại: ' + (err.response?.data?.error || err.message));
        }
    };

    // 🔹 Từ chối đặt mượn
    const reject = async (id) => {
        const ly_do = prompt('Vui lòng nhập lý do từ chối:');
        if (!ly_do) return; // Nếu không nhập lý do, hủy bỏ

        try {
            await axiosClient.put(`/dat-muon/${id}/reject`, { ly_do, ma_nhan_vien: 1 }); // Thêm ma_nhan_vien giả định
            alert('Từ chối đơn đặt mượn thành công!');
            setSelected(null);
            setDetail({});
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Từ chối đơn đặt mượn thất bại: ' + (err.response?.data?.error || err.message));
        }
    };

    // 🔹 Xác nhận trả sách
    const confirmReturn = async (id) => {
        try {
            await axiosClient.post('/tra-sach/confirm', { ma_dat_muon: id });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    // 🔹 Gia hạn
    const extend = async (id) => {
        try {
            await axiosClient.post('/gia-han', { ma_dat_muon: id });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, [tab]);

    useEffect(() => {
        setCurrentPage(1);
    }, [tab]);

    const filtered = list.filter((item) => {
        if (tab === 'cho_duyet') return item.trang_thai === 'Chờ duyệt';
        if (tab === 'dang_muon') return item.trang_thai === 'Đang mượn';
        return true;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const paginatedItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📚 Quản lý đặt mượn</h1>

            {/* Tabs */}
            <div style={styles.tabs}>
                {tabs.map((t) => {
                    const count = list.filter((item) => {
                        if (t.key === 'cho_duyet') return item.trang_thai === 'Chờ duyệt';
                        if (t.key === 'dang_muon') return item.trang_thai === 'Đang mượn';
                        return false;
                    }).length;

                    return (
                        <button
                            key={t.key}
                            onClick={() => setTab(t.key)}
                            style={{
                                ...styles.tabButton,
                                ...(tab === t.key ? styles.tabActive : styles.tabInactive)
                            }}
                            onMouseEnter={(e) => {
                                if (tab !== t.key) {
                                    e.target.style.backgroundColor = styles.tabInactiveHover.backgroundColor;
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (tab !== t.key) {
                                    e.target.style.backgroundColor = styles.tabInactive.backgroundColor;
                                }
                            }}
                        >
                            {t.label}
                            <span
                                style={{
                                    ...styles.tabCount,
                                    ...(tab === t.key ? {} : styles.tabCountInactive)
                                }}
                            >
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Table */}
            {loading ? (
                <p style={styles.loading}>⏳ Đang tải dữ liệu...</p>
            ) : error ? (
                <p style={styles.error}>{error}</p>
            ) : filtered.length === 0 ? (
                <p style={styles.noData}>Không có phiếu đặt mượn nào trong mục này.</p>
            ) : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead style={styles.tableHead}>
                            <tr>
                                <th style={styles.tableTh}>Mã đặt mượn</th>
                                <th style={styles.tableTh}>Độc giả</th>
                                <th style={styles.tableTh}>Ngày đặt</th>
                                <th style={styles.tableTh}>Ngày dự kiến mượn</th>
                                <th style={styles.tableTh}>Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedItems.map((item) => (
                                <tr
                                    key={item.ma_dat_muon}
                                    onClick={() => {
                                        setSelected(item);
                                        fetchDetail(item.ma_dat_muon);
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = styles.tableRowHover.backgroundColor;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = '';
                                    }}
                                >
                                    <td style={styles.tableTd}>{item.ma_dat_muon}</td>
                                    <td style={styles.tableTd}>{item.ma_nguoi_dung || '—'}</td>
                                    <td style={styles.tableTd}>{new Date(item.ngay_dat).toLocaleDateString('vi-VN')}</td>
                                    <td style={styles.tableTd}>{new Date(item.ngay_du_kien_muon).toLocaleDateString('vi-VN')}</td>
                                    <td style={styles.tableTd}>
                                        <span
                                            style={{
                                                ...styles.statusBadge,
                                                ...(item.trang_thai === 'Chờ duyệt' ? styles.statusChoDuyet : item.trang_thai === 'Đang mượn' ? styles.statusDangMuon : item.trang_thai === 'Đã trả' ? styles.statusDaTra : styles.statusQuaHan)
                                            }}
                                        >
                                            {item.trang_thai}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div style={styles.pagination}>
                    <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        style={{
                            ...styles.paginationButton,
                            ...(currentPage === 1 ? styles.paginationButtonDisabled : {})
                        }}
                    >
                        Trước
                    </button>
                    <span style={styles.paginationText}>
                        Trang {currentPage} / {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        style={{
                            ...styles.paginationButton,
                            ...(currentPage === totalPages ? styles.paginationButtonDisabled : {})
                        }}
                    >
                        Sau
                    </button>
                </div>
            )}

            {/* 🔹 POPUP CHI TIẾT PHIẾU ĐẶT MƯỢN */}
            {selected && (
                <div
                    style={styles.popupOverlay}
                    onClick={() => {
                        setSelected(null);
                        setDetail({});
                    }}
                >
                    <div style={styles.popupContent} onClick={(e) => e.stopPropagation()}>
                        <h2 style={styles.popupTitle}>📄 Chi tiết phiếu đặt mượn #{selected?.ma_dat_muon}</h2>

                        {loadingDetail ? (
                            <p style={styles.loading}>⏳ Đang tải chi tiết...</p>
                        ) : !detail || Object.keys(detail).length === 0 ? (
                            <p style={styles.noData}>Không có dữ liệu chi tiết.</p>
                        ) : (
                            <div style={styles.detailContainer}>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Mã đặt mượn:</span>
                                    <span style={styles.detailValue}>{detail.ma_dat_muon}</span>
                                </div>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Độc giả:</span>
                                    <span style={styles.detailValue}>{detail.ma_nguoi_dung || '—'}</span>
                                </div>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Nhân viên:</span>
                                    <span style={styles.detailValue}>{detail.ma_nhan_vien || '—'}</span>
                                </div>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Ngày đặt:</span>
                                    <span style={styles.detailValue}>{new Date(detail.ngay_dat).toLocaleDateString('vi-VN')}</span>
                                </div>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Ngày dự kiến mượn:</span>
                                    <span style={styles.detailValue}>{new Date(detail.ngay_du_kien_muon).toLocaleDateString('vi-VN')}</span>
                                </div>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Trạng thái:</span>
                                    <span style={styles.detailValue}>{detail.trang_thai}</span>
                                </div>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Ghi chú:</span>
                                    <span style={styles.detailValue}>{detail.ghi_chu || '—'}</span>
                                </div>
                            </div>
                        )}

                        <div style={styles.popupActions}>
                            {selected?.trang_thai === 'Chờ duyệt' && (
                                <>
                                    <button
                                        onClick={() => approve(selected.ma_dat_muon)}
                                        style={styles.approveButton}
                                        onMouseEnter={(e) => {
                                            e.target.style.backgroundColor = styles.approveButtonHover.backgroundColor;
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.backgroundColor = styles.approveButton.backgroundColor;
                                        }}
                                    >
                                        Duyệt
                                    </button>
                                    <button
                                        onClick={() => reject(selected.ma_dat_muon)}
                                        style={styles.rejectButton}
                                        onMouseEnter={(e) => {
                                            e.target.style.backgroundColor = styles.rejectButtonHover.backgroundColor;
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.backgroundColor = styles.rejectButton.backgroundColor;
                                        }}
                                    >
                                        Từ chối
                                    </button>
                                </>
                            )}

                            <button
                                onClick={() => {
                                    setSelected(null);
                                    setDetail({});
                                }}
                                style={styles.closeButton}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = styles.closeButtonHover.backgroundColor;
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = styles.closeButton.backgroundColor;
                                }}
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

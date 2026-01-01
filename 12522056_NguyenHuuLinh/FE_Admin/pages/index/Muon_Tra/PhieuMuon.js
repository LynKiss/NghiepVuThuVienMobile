'use client';
import { useEffect, useState } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { styles } from './styles';

export default function QuanLyPhieuMuon() {
    const [list, setList] = useState([]);
    const [tab, setTab] = useState('dang_muon');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(null);
    const [detail, setDetail] = useState({});
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const tabs = [
        { key: 'dang_muon', label: 'Đang mượn' },
        { key: 'da_tra', label: 'Đã trả' },
        { key: 'qua_han', label: 'Quá hạn' }
    ];

    // 🔹 Lấy danh sách phiếu mượn
    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await axiosClient.get('/phieu_muon');
            setList(res.data);
        } catch (err) {
            console.error(err);
            setError('Không tải được dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    // 🔹 Lấy chi tiết phiếu mượn khi click
    const fetchDetail = async (maPhieuMuon) => {
        setLoadingDetail(true);
        try {
            const res = await axiosClient.get(`/phieu_muon/${maPhieuMuon}`);
            setDetail(Array.isArray(res.data) ? res.data[0] : res.data);
        } catch (err) {
            console.error(err);
            setDetail({});
        } finally {
            setLoadingDetail(false);
        }
    };

    // 🔹 Yêu cầu trả sách
    const requestReturn = async (id) => {
        try {
            await axiosClient.post('/tra-sach/request', { ma_phieu_muon: id });
            alert('Yêu cầu trả sách thành công!');
            setSelected(null);
            setDetail({});
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Yêu cầu trả sách thất bại: ' + (err.response?.data?.error || err.message));
        }
    };

    // 🔹 Gia hạn
    const extend = async (id) => {
        try {
            await axiosClient.post('/gia-han', { ma_phieu_muon: id, so_ngay: 7 });
            alert('Gia hạn phiếu mượn thành công!');
            setSelected(null);
            setDetail({});
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Gia hạn phiếu mượn thất bại: ' + (err.response?.data?.error || err.message));
        }
    };

    useEffect(() => {
        fetchData();
    }, [tab]);

    useEffect(() => {
        setCurrentPage(1);
    }, [tab]);

    const isOverdue = (item) => {
        if (item.trang_thai === 'Quá hạn') return true;
        if (item.trang_thai === 'Đang mượn' && item.ngay_hen_tra) {
            return new Date(item.ngay_hen_tra) < new Date();
        }
        return false;
    };

    const filtered = list.filter((item) => {
        if (tab === 'dang_muon') return item.trang_thai === 'Đang mượn' && !isOverdue(item);
        if (tab === 'da_tra') return item.trang_thai === 'Đã trả';
        if (tab === 'qua_han') return isOverdue(item);
        return true;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const paginatedItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📚 Quản lý phiếu mượn</h1>

            {/* Tabs */}
            <div style={styles.tabs}>
                {tabs.map((t) => {
                    const count = list.filter((item) => {
                        if (t.key === 'dang_muon') return item.trang_thai === 'Đang mượn' && !isOverdue(item);
                        if (t.key === 'da_tra') return item.trang_thai === 'Đã trả';
                        if (t.key === 'qua_han') return isOverdue(item);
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
                <p style={styles.noData}>Không có phiếu mượn nào trong mục này.</p>
            ) : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead style={styles.tableHead}>
                            <tr>
                                <th style={styles.tableTh}>Mã phiếu mượn</th>
                                <th style={styles.tableTh}>Độc giả</th>
                                <th style={styles.tableTh}>Nhân viên</th>
                                <th style={styles.tableTh}>Ngày mượn</th>
                                <th style={styles.tableTh}>Ngày dự kiến trả</th>
                                <th style={styles.tableTh}>Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedItems.map((item) => (
                                <tr
                                    key={item.ma_phieu_muon}
                                    onClick={() => {
                                        setSelected(item);
                                        fetchDetail(item.ma_phieu_muon);
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = styles.tableRowHover.backgroundColor;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = '';
                                    }}
                                >
                                    <td style={styles.tableTd}>{item.ma_phieu_muon}</td>
                                    <td style={styles.tableTd}>{item.ma_nguoi_dung || '—'}</td>
                                    <td style={styles.tableTd}>{item.ma_nhan_vien || '—'}</td>
                                    <td style={styles.tableTd}>{item.ngay_muon ? new Date(item.ngay_muon).toLocaleDateString('vi-VN') : '—'}</td>
                                    <td style={styles.tableTd}>{item.ngay_hen_tra ? new Date(item.ngay_hen_tra).toLocaleDateString('vi-VN') : '—'}</td>
                                    <td style={styles.tableTd}>
                                        <span
                                            style={{
                                                ...styles.statusBadge,
                                                ...(item.trang_thai === 'Đang mượn' ? styles.statusDangMuon : item.trang_thai === 'Đã trả' ? styles.statusDaTra : item.trang_thai === 'Quá hạn' ? styles.statusQuaHan : item.trang_thai === 'Chưa đủ' ? styles.statusChoDuyet : item.trang_thai === 'Mất sách' ? styles.statusQuaHan : styles.statusQuaHan)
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

            {/* 🔹 POPUP CHI TIẾT PHIẾU MƯỢN */}
            {selected && (
                <div
                    style={styles.popupOverlay}
                    onClick={() => {
                        setSelected(null);
                        setDetail({});
                    }}
                >
                    <div style={styles.popupContent} onClick={(e) => e.stopPropagation()}>
                        <h2 style={styles.popupTitle}>📄 Chi tiết phiếu mượn #{selected?.ma_phieu_muon}</h2>

                        {loadingDetail ? (
                            <p style={styles.loading}>⏳ Đang tải chi tiết...</p>
                        ) : !detail || Object.keys(detail).length === 0 ? (
                            <p style={styles.noData}>Không có dữ liệu chi tiết.</p>
                        ) : (
                            <div style={styles.detailContainer}>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Mã phiếu mượn:</span>
                                    <span style={styles.detailValue}>{detail.ma_phieu_muon}</span>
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
                                    <span style={styles.detailLabel}>Ngày mượn:</span>
                                    <span style={styles.detailValue}>{detail.ngay_muon ? new Date(detail.ngay_muon).toLocaleDateString('vi-VN') : '—'}</span>
                                </div>
                                <div style={styles.detailRow}>
                                    <span style={styles.detailLabel}>Ngày dự kiến trả:</span>
                                    <span style={styles.detailValue}>{detail.ngay_hen_tra ? new Date(detail.ngay_hen_tra).toLocaleDateString('vi-VN') : '—'}</span>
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
                            {isOverdue(selected) && (
                                <button
                                    onClick={() => requestReturn(selected.ma_phieu_muon)}
                                    style={styles.confirmButton}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = styles.confirmButtonHover.backgroundColor;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = styles.confirmButton.backgroundColor;
                                    }}
                                >
                                    Yêu cầu trả
                                </button>
                            )}
                            {selected?.trang_thai === 'Đang mượn' && !isOverdue(selected) && (
                                <button
                                    onClick={() => extend(selected.ma_phieu_muon)}
                                    style={styles.extendButton}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = styles.extendButtonHover.backgroundColor;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = styles.extendButton.backgroundColor;
                                    }}
                                >
                                    Gia hạn
                                </button>
                            )}
                            {selected?.trang_thai === 'Đã trả' && (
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
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

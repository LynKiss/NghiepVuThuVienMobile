'use client';
import { useEffect, useState } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { styles } from './styles';

export default function QuanLyYeuCauTra() {
    const [list, setList] = useState([]);
    const [tab, setTab] = useState('yeu_cau_tra');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(null);
    const [detail, setDetail] = useState({});
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const tabs = [
        { key: 'yeu_cau_tra', label: 'Yêu cầu trả' },
        { key: 'phieu_tra', label: 'Phiếu trả' }
    ];

    // 🔹 Lấy danh sách yêu cầu trả hoặc phiếu trả
    const fetchData = async () => {
        try {
            setLoading(true);
            let res;
            if (tab === 'yeu_cau_tra') {
                res = await axiosClient.get('/yeu-cau-tra');
            } else {
                res = await axiosClient.get('/phieu_tra');
            }
            setList(res.data);
        } catch (err) {
            console.error(err);
            setError('Không tải được dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    // 🔹 Lấy chi tiết yêu cầu trả khi click
    const fetchDetail = async (id) => {
        setLoadingDetail(true);
        try {
            let res;
            if (tab === 'yeu_cau_tra') {
                res = await axiosClient.get(`/yeu-cau-tra/${id}`);
            } else {
                res = await axiosClient.get(`/phieu_tra/${id}`);
            }
            setDetail(Array.isArray(res.data) ? res.data[0] : res.data);
        } catch (err) {
            console.error(err);
            setDetail({});
        } finally {
            setLoadingDetail(false);
        }
    };

    // 🔹 Duyệt yêu cầu trả
    const approveRequest = async (id) => {
        try {
            await axiosClient.put(`/yeu-cau-tra/${id}/trang-thai`, { trang_thai: 'da_xac_nhan' });
            alert('Duyệt yêu cầu trả thành công!');
            setSelected(null);
            setDetail({});
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Duyệt yêu cầu trả thất bại: ' + (err.response?.data?.error || err.message));
        }
    };

    // 🔹 Từ chối yêu cầu trả
    const rejectRequest = async (id) => {
        const ly_do = prompt('Vui lòng nhập lý do từ chối:');
        if (!ly_do) return; // Nếu không nhập lý do, hủy bỏ

        try {
            await axiosClient.put(`/yeu-cau-tra/${id}/trang-thai`, { trang_thai: 'huy' });
            alert('Từ chối yêu cầu trả thành công!');
            setSelected(null);
            setDetail({});
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Từ chối yêu cầu trả thất bại: ' + (err.response?.data?.error || err.message));
        }
    };

    useEffect(() => {
        fetchData();
    }, [tab]);

    useEffect(() => {
        setCurrentPage(1);
    }, [tab]);

    const filtered = list.filter((item) => {
        if (tab === 'yeu_cau_tra') return true; // Có thể lọc theo trạng thái nếu cần
        if (tab === 'phieu_tra') return true;
        return true;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const paginatedItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📚 Quản lý yêu cầu trả</h1>

            {/* Tabs */}
            <div style={styles.tabs}>
                {tabs.map((t) => {
                    const count = list.length; // Có thể tính count theo trạng thái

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
                <p style={styles.noData}>Không có dữ liệu nào trong mục này.</p>
            ) : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead style={styles.tableHead}>
                            <tr>
                                {tab === 'yeu_cau_tra' ? (
                                    <>
                                        <th style={styles.tableTh}>Mã yêu cầu</th>
                                        <th style={styles.tableTh}>Mã phiếu mượn</th>
                                        <th style={styles.tableTh}>Độc giả</th>
                                        <th style={styles.tableTh}>Ngày gửi</th>
                                        <th style={styles.tableTh}>Trạng thái</th>
                                    </>
                                ) : (
                                    <>
                                        <th style={styles.tableTh}>Mã phiếu trả</th>
                                        <th style={styles.tableTh}>Mã phiếu mượn</th>
                                        <th style={styles.tableTh}>Nhân viên</th>
                                        <th style={styles.tableTh}>Ngày trả</th>
                                        <th style={styles.tableTh}>Ghi chú</th>
                                    </>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedItems.map((item) => (
                                <tr
                                    key={tab === 'yeu_cau_tra' ? item.ma_yeu_cau : item.ma_phieu_tra}
                                    onClick={() => {
                                        setSelected(item);
                                        fetchDetail(tab === 'yeu_cau_tra' ? item.ma_yeu_cau : item.ma_phieu_tra);
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = styles.tableRowHover.backgroundColor;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = '';
                                    }}
                                >
                                    {tab === 'yeu_cau_tra' ? (
                                        <>
                                            <td style={styles.tableTd}>{item.ma_yeu_cau}</td>
                                            <td style={styles.tableTd}>{item.ma_phieu_muon}</td>
                                            <td style={styles.tableTd}>{item.ma_doc_gia || '—'}</td>
                                            <td style={styles.tableTd}>{new Date(item.ngay_gui).toLocaleDateString('vi-VN')}</td>
                                            <td style={styles.tableTd}>
                                                <span
                                                    style={{
                                                        ...styles.statusBadge,
                                                        ...(item.trang_thai === 'cho_xac_nhan' ? styles.statusChoDuyet : item.trang_thai === 'da_xac_nhan' ? styles.statusDangMuon : item.trang_thai === 'huy' ? styles.statusQuaHan : styles.statusQuaHan)
                                                    }}
                                                >
                                                    {item.trang_thai === 'cho_xac_nhan' ? 'Chờ xác nhận' : item.trang_thai === 'da_xac_nhan' ? 'Đã xác nhận' : item.trang_thai === 'huy' ? 'Hủy' : item.trang_thai}
                                                </span>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td style={styles.tableTd}>{item.ma_phieu_tra}</td>
                                            <td style={styles.tableTd}>{item.ma_phieu_muon}</td>
                                            <td style={styles.tableTd}>{item.ma_nhan_vien || '—'}</td>
                                            <td style={styles.tableTd}>{new Date(item.ngay_tra).toLocaleDateString('vi-VN')}</td>
                                            <td style={styles.tableTd}>{item.ghi_chu || '—'}</td>
                                        </>
                                    )}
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

            {/* 🔹 POPUP CHI TIẾT */}
            {selected && (
                <div
                    style={styles.popupOverlay}
                    onClick={() => {
                        setSelected(null);
                        setDetail({});
                    }}
                >
                    <div style={styles.popupContent} onClick={(e) => e.stopPropagation()}>
                        <h2 style={styles.popupTitle}>
                            📄 Chi tiết {tab === 'yeu_cau_tra' ? 'yêu cầu trả' : 'phiếu trả'} #{tab === 'yeu_cau_tra' ? selected?.ma_yeu_cau : selected?.ma_phieu_tra}
                        </h2>

                        {loadingDetail ? (
                            <p style={styles.loading}>⏳ Đang tải chi tiết...</p>
                        ) : !detail || Object.keys(detail).length === 0 ? (
                            <p style={styles.noData}>Không có dữ liệu chi tiết.</p>
                        ) : (
                            <div style={styles.detailContainer}>
                                {tab === 'yeu_cau_tra' ? (
                                    <>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Mã yêu cầu:</span>
                                            <span style={styles.detailValue}>{detail.ma_yeu_cau}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Mã phiếu mượn:</span>
                                            <span style={styles.detailValue}>{detail.ma_phieu_muon}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Độc giả:</span>
                                            <span style={styles.detailValue}>{detail.ma_doc_gia || '—'}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Ngày gửi:</span>
                                            <span style={styles.detailValue}>{new Date(detail.ngay_gui).toLocaleDateString('vi-VN')}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Trạng thái:</span>
                                            <span style={styles.detailValue}>
                                                {detail.trang_thai === 'cho_xac_nhan' ? 'Chờ xác nhận' : detail.trang_thai === 'da_xac_nhan' ? 'Đã xác nhận' : detail.trang_thai === 'huy' ? 'Hủy' : detail.trang_thai}
                                            </span>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Mã phiếu trả:</span>
                                            <span style={styles.detailValue}>{detail.ma_phieu_tra}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Mã phiếu mượn:</span>
                                            <span style={styles.detailValue}>{detail.ma_phieu_muon}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Nhân viên:</span>
                                            <span style={styles.detailValue}>{detail.ma_nhan_vien || '—'}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Ngày trả:</span>
                                            <span style={styles.detailValue}>{new Date(detail.ngay_tra).toLocaleDateString('vi-VN')}</span>
                                        </div>
                                        <div style={styles.detailRow}>
                                            <span style={styles.detailLabel}>Ghi chú:</span>
                                            <span style={styles.detailValue}>{detail.ghi_chu || '—'}</span>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        <div style={styles.popupActions}>
                            {tab === 'yeu_cau_tra' && selected?.trang_thai === 'cho_xac_nhan' && (
                                <>
                                    <button
                                        onClick={() => approveRequest(selected.ma_yeu_cau)}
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
                                        onClick={() => rejectRequest(selected.ma_yeu_cau)}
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

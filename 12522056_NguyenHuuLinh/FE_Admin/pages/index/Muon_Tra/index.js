'use client';
import { useState } from 'react';
import QuanLyDatMuon from './DatMuon';
import QuanLyPhieuMuon from './PhieuMuon';
import QuanLyYeuCauTra from './YeuCauTra';
import { styles } from './styles';

export default function QuanLyMuonTra() {
    const [activeTab, setActiveTab] = useState('dat_muon');

    const tabs = [
        { key: 'dat_muon', label: 'Đặt mượn' },
        { key: 'phieu_muon', label: 'Phiếu mượn' },
        { key: 'yeu_cau_tra', label: 'Yêu cầu trả' }
    ];

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>📚 Quản lý mượn trả</h1>

            {/* Main Tabs */}
            <div style={styles.tabs}>
                {tabs.map((t) => (
                    <button
                        key={t.key}
                        onClick={() => setActiveTab(t.key)}
                        style={{
                            ...styles.tabButton,
                            ...(activeTab === t.key ? styles.tabActive : styles.tabInactive)
                        }}
                        onMouseEnter={(e) => {
                            if (activeTab !== t.key) {
                                e.target.style.backgroundColor = styles.tabInactiveHover.backgroundColor;
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== t.key) {
                                e.target.style.backgroundColor = styles.tabInactive.backgroundColor;
                            }
                        }}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Stats Cards */}
            <div style={styles.statsContainer}>
                <div style={styles.statCard}>
                    <div style={styles.statNumber}>📚</div>
                    <div style={styles.statLabel}>TỔNG QUAN</div>
                </div>
                <div style={styles.statCard}>
                    <div style={styles.statNumber}>🔄</div>
                    <div style={styles.statLabel}>ĐANG XỬ LÝ</div>
                </div>
                <div style={styles.statCard}>
                    <div style={styles.statNumber}>✅</div>
                    <div style={styles.statLabel}>HOÀN THÀNH</div>
                </div>
                <div style={styles.statCard}>
                    <div style={styles.statNumber}>⚠️</div>
                    <div style={styles.statLabel}>CẦN CHÚ Ý</div>
                </div>
            </div>

            {/* Content */}
            {activeTab === 'dat_muon' && <QuanLyDatMuon />}
            {activeTab === 'phieu_muon' && <QuanLyPhieuMuon />}
            {activeTab === 'yeu_cau_tra' && <QuanLyYeuCauTra />}
        </div>
    );
}

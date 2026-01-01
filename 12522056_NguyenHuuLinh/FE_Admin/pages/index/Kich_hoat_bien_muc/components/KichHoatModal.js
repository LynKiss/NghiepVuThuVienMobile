'use client';
import React, { useState } from 'react';
import axiosClient from '../../../../utils/axiosClient';
import { styles } from '../styles';

export default function KichHoatModal({ sach, onClose, onSuccess }) {
    const [form, setForm] = useState({
        so_ban_sao: 1,
        vi_tri: '',
        gia: 0,
        update_flag: 0
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            const res = await axiosClient.post('/bienmuc/kichhoat', {
                ma_bien_muc: sach.ma_bien_muc,
                ...form
            });
            console.log('API Response:', res.data);
            setMessage(res.data.message || 'Kích hoạt thành công');
            setTimeout(onSuccess, 1000);
        } catch (err) {
            console.error('API Error:', err);
            setMessage(err.response?.data?.message || 'Lỗi kích hoạt');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.modalOverlay}>
            <div style={styles.modal}>
                <h3>⚙️ Kích hoạt biên mục</h3>
                <p>
                    <b>{sach.tieu_de}</b> ({sach.isbn || 'Không có ISBN'})
                </p>

                <form onSubmit={handleSubmit}>
                    <label>Số bản sao</label>
                    <input type="number" min="1" value={form.so_ban_sao} onChange={(e) => setForm({ ...form, so_ban_sao: e.target.value })} style={styles.input} required />

                    <label>Vị trí lưu trữ</label>
                    <input type="text" placeholder="VD: Kệ A3, hàng 2" value={form.vi_tri} onChange={(e) => setForm({ ...form, vi_tri: e.target.value })} style={styles.input} />

                    <label>Giá nhập (₫)</label>
                    <input type="number" min="0" value={form.gia} onChange={(e) => setForm({ ...form, gia: e.target.value })} style={styles.input} />

                    <label>Cập nhật metadata (nếu ISBN trùng)</label>
                    <select value={form.update_flag} onChange={(e) => setForm({ ...form, update_flag: e.target.value })} style={styles.input}>
                        <option value="0">Không cập nhật, chỉ thêm bản sao</option>
                        <option value="1">Cập nhật metadata + thêm bản sao</option>
                    </select>

                    <div style={styles.modalButtons}>
                        <button type="submit" style={styles.btnPrimary} disabled={loading}>
                            {loading ? 'Đang kích hoạt...' : '💾 Kích hoạt'}
                        </button>
                        <button type="button" style={styles.btnSecondary} onClick={onClose}>
                            ✖ Đóng
                        </button>
                    </div>
                </form>

                {message && <div style={styles.message}>{message}</div>}
            </div>
        </div>
    );
}

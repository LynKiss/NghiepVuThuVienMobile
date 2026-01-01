'use client';
import React, { useState, useEffect } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { useRouter } from 'next/router';
import { styles } from './styles';

// PrimeReact imports
import { Dropdown } from 'primereact/dropdown';
import { AutoComplete } from 'primereact/autocomplete';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { InputNumber } from 'primereact/inputnumber';
import { InputSwitch } from 'primereact/inputswitch';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';

export default function ThemBienMuc() {
    const router = useRouter();
    const [imageFile, setImageFile] = useState(null);
    const [pdfFile, setPdfFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [formData, setFormData] = useState({
        // Thông tin chính
        tieu_de: '',
        tom_tat: '',
        isbn: '',
        nam_xuat_ban: '',
        nha_xuat_ban: '',
        so_trang: '',
        ngon_ngu: '',
        dinh_danh: '',
        ma_danh_muc: '',
        ma_nha_cung_cap: '',
        ma_khu_vuc: '',
        noi_bat: false,
        tac_gia: '',
        // Thông tin phụ
        nhan_de_phu: '',
        so_cutter_tac_gia: '',
        phan_loai_tai_lieu: '',
        lan_tai_ban: 1,
        kho_sach_cm: '',
        tai_lieu_kem_theo: '',
        chu_de: '',
        so_chung_tu: ''
    });
    const [anhChungTu, setAnhChungTu] = useState(null);
    const [previewChungTu, setPreviewChungTu] = useState('');
    const [uploading, setUploading] = useState(false);

    // State for dropdowns and autocomplete
    const [danhMucOptions, setDanhMucOptions] = useState([]);
    const [nhaXuatBanOptions, setNhaXuatBanOptions] = useState([]);
    const [ngonNguOptions, setNgonNguOptions] = useState([]);
    const [theLoaiOptions, setTheLoaiOptions] = useState([]);
    const [nhaCungCapOptions, setNhaCungCapOptions] = useState([]);
    const [khuVucOptions, setKhuVucOptions] = useState([]);

    // Fetch options on component mount
    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const [danhMucRes, nxbRes, ngonNguRes, theLoaiRes, nccRes, kvRes] = await Promise.all([
                    axiosClient.get('/the_loai'),
                    axiosClient.get('/nha_xuat_ban'),
                    axiosClient.get('/ngon_ngu'),
                    axiosClient.get('/the_loai'),
                    axiosClient.get('/nha_cung_cap'),
                    axiosClient.get('/khu_vuc')
                ]);
                setDanhMucOptions(danhMucRes.data || []);
                setNhaXuatBanOptions(nxbRes.data || []);
                setNgonNguOptions(ngonNguRes.data || []);
                setTheLoaiOptions(theLoaiRes.data || []);
                setNhaCungCapOptions(nccRes.data || []);
                setKhuVucOptions(kvRes.data || []);
            } catch (err) {
                console.error('Lỗi khi tải danh sách:', err);
            }
        };
        fetchOptions();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);

        // Tách tác giả từ chuỗi cách nhau bởi dấu phẩy
        const tacGiaArray = formData.tac_gia
            .split(',')
            .map((name) => name.trim())
            .filter((name) => name);

        // Tạo object thong_tin_phu
        const thongTinPhu = {
            nhan_de_phu: formData.nhan_de_phu,
            so_cutter_tac_gia: formData.so_cutter_tac_gia,
            phan_loai_tai_lieu: formData.phan_loai_tai_lieu,
            lan_tai_ban: formData.lan_tai_ban,
            kho_sach_cm: formData.kho_sach_cm,
            tai_lieu_kem_theo: formData.tai_lieu_kem_theo,
            chu_de: formData.chu_de,
            so_chung_tu: formData.so_chung_tu
        };

        const fd = new FormData();

        // Thêm thông tin chính
        fd.append('tieu_de', formData.tieu_de);
        fd.append('tom_tat', formData.tom_tat);
        fd.append('isbn', formData.isbn);
        fd.append('nam_xuat_ban', formData.nam_xuat_ban);
        fd.append('nha_xuat_ban', formData.nha_xuat_ban);
        fd.append('so_trang', formData.so_trang);
        fd.append('ngon_ngu', formData.ngon_ngu);
        fd.append('dinh_danh', formData.dinh_danh);
        fd.append('ma_danh_muc', formData.ma_danh_muc);
        fd.append('ma_nha_cung_cap', formData.ma_nha_cung_cap);
        fd.append('ma_khu_vuc', formData.ma_khu_vuc);
        fd.append('noi_bat', formData.noi_bat ? '1' : '0');
        fd.append('tac_gia', JSON.stringify(tacGiaArray));

        // Thêm thông tin phụ
        fd.append('thong_tin_phu', JSON.stringify(thongTinPhu));

        // Thêm files
        if (imageFile) fd.append('hinh_bia', imageFile);
        if (pdfFile) fd.append('pdf', pdfFile);
        if (anhChungTu) fd.append('anh_chung_tu', anhChungTu);

        try {
            await axiosClient.post('/bienmuc', fd, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('✅ Thêm biên mục thành công!');
            router.push('/index/BienMucSach');
        } catch (error) {
            console.error('Lỗi khi thêm biên mục:', error);
            alert('❌ Lỗi khi thêm biên mục!');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={styles.page}>
            {uploading && (
                <div style={styles.modal}>
                    <div style={styles.modalContent}>
                        <div style={styles.spinner}></div>
                        <h3>Đang lưu biên mục...</h3>
                        <p>Vui lòng chờ trong giây lát</p>
                    </div>
                </div>
            )}
            <div style={styles.container}>
                <h2 style={styles.header}>📘 Thêm Biên mục Sách</h2>
                <form style={styles.form} onSubmit={handleSubmit}>
                    {/* Thông tin chính */}
                    <div style={{ marginBottom: '30px', padding: '24px', border: '2px solid #e9ecef', borderRadius: '12px', backgroundColor: '#f8f9fa' }}>
                        <h3 style={{ color: '#2c3e50', marginBottom: '24px', fontSize: '20px', fontWeight: '700' }}>📖 Thông tin chính</h3>

                        <div style={styles.twoCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Tiêu đề sách *</label>
                                <input type="text" style={styles.input} value={formData.tieu_de} onChange={(e) => setFormData({ ...formData, tieu_de: e.target.value })} required />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>ISBN</label>
                                <input type="text" style={styles.input} value={formData.isbn} onChange={(e) => setFormData({ ...formData, isbn: e.target.value })} />
                            </div>
                        </div>

                        <div style={styles.field}>
                            <label style={styles.label}>Tóm tắt</label>
                            <textarea style={styles.textarea} value={formData.tom_tat} onChange={(e) => setFormData({ ...formData, tom_tat: e.target.value })} rows="3" />
                        </div>

                        <div style={styles.twoCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Năm xuất bản</label>
                                <input type="number" style={styles.input} value={formData.nam_xuat_ban} onChange={(e) => setFormData({ ...formData, nam_xuat_ban: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Nhà xuất bản</label>
                                <Dropdown
                                    value={formData.nha_xuat_ban}
                                    options={nhaXuatBanOptions}
                                    onChange={(e) => setFormData({ ...formData, nha_xuat_ban: e.value })}
                                    optionLabel="ten_nxb"
                                    optionValue="ten_nxb"
                                    placeholder="Chọn nhà xuất bản"
                                    filter
                                    showClear
                                    className="w-full"
                                />
                            </div>
                        </div>

                        <div style={styles.fourCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Số trang</label>
                                <input type="number" style={styles.inputNarrow} value={formData.so_trang} onChange={(e) => setFormData({ ...formData, so_trang: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Ngôn ngữ</label>
                                <Dropdown
                                    value={formData.ngon_ngu}
                                    options={ngonNguOptions}
                                    onChange={(e) => setFormData({ ...formData, ngon_ngu: e.value })}
                                    optionLabel="ten_ngon_ngu"
                                    optionValue="ten_ngon_ngu"
                                    placeholder="Chọn ngôn ngữ"
                                    filter
                                    showClear
                                    className="w-full"
                                />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Định danh</label>
                                <input type="text" style={styles.inputNarrow} value={formData.dinh_danh} onChange={(e) => setFormData({ ...formData, dinh_danh: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Mã danh mục</label>
                                <Dropdown
                                    value={formData.ma_danh_muc}
                                    options={theLoaiOptions}
                                    onChange={(e) => setFormData({ ...formData, ma_danh_muc: e.value })}
                                    optionLabel="ten_the_loai"
                                    optionValue="ma_the_loai"
                                    placeholder="Chọn thể loại"
                                    filter
                                    showClear
                                    className="w-full"
                                />
                            </div>
                        </div>

                        <div style={styles.twoCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Nhà cung cấp</label>
                                <Dropdown
                                    value={formData.ma_nha_cung_cap}
                                    options={nhaCungCapOptions}
                                    onChange={(e) => setFormData({ ...formData, ma_nha_cung_cap: e.value })}
                                    optionLabel="ten_ncc"
                                    optionValue="ma_ncc"
                                    placeholder="Chọn nhà cung cấp"
                                    filter
                                    showClear
                                    className="w-full"
                                />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Khu vực</label>
                                <Dropdown
                                    value={formData.ma_khu_vuc}
                                    options={khuVucOptions}
                                    onChange={(e) => setFormData({ ...formData, ma_khu_vuc: e.value })}
                                    optionLabel="ten_khu_vuc"
                                    optionValue="ma_khu_vuc"
                                    placeholder="Chọn khu vực"
                                    filter
                                    showClear
                                    className="w-full"
                                />
                            </div>
                        </div>

                        <div style={styles.twoCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Tác giả (cách nhau bởi dấu phẩy)</label>
                                <input type="text" style={styles.input} placeholder="VD: Nguyễn Văn A, Trần Thị B" value={formData.tac_gia} onChange={(e) => setFormData({ ...formData, tac_gia: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Nổi bật</label>
                                <div style={styles.toggleContainer}>
                                    <label style={styles.toggleSwitch}>
                                        <input type="checkbox" checked={formData.noi_bat} onChange={(e) => setFormData({ ...formData, noi_bat: e.target.checked })} style={styles.toggleInput} />
                                        <span
                                            style={{
                                                ...styles.toggleSlider,
                                                ...(formData.noi_bat ? styles.toggleInputChecked : {})
                                            }}
                                        >
                                            <span
                                                style={{
                                                    ...styles.toggleSliderBefore,
                                                    ...(formData.noi_bat ? styles.toggleSliderChecked : {})
                                                }}
                                            ></span>
                                        </span>
                                    </label>
                                    <span style={styles.toggleLabel}>{formData.noi_bat ? 'Có' : 'Không'}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Thông tin phụ */}
                    <div style={{ marginBottom: '30px', padding: '24px', border: '2px solid #e9ecef', borderRadius: '12px', backgroundColor: '#f8f9fa' }}>
                        <h3 style={{ color: '#2c3e50', marginBottom: '24px', fontSize: '20px', fontWeight: '700' }}>📋 Thông tin phụ</h3>

                        <div style={styles.twoCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Nhân đề phụ</label>
                                <input type="text" style={styles.input} value={formData.nhan_de_phu} onChange={(e) => setFormData({ ...formData, nhan_de_phu: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Phân loại tài liệu</label>
                                <input type="text" style={styles.input} placeholder="VD: 005.133" value={formData.phan_loai_tai_lieu} onChange={(e) => setFormData({ ...formData, phan_loai_tai_lieu: e.target.value })} />
                            </div>
                        </div>

                        <div style={styles.threeCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Lần tái bản</label>
                                <input type="number" style={styles.inputNarrow} value={formData.lan_tai_ban} onChange={(e) => setFormData({ ...formData, lan_tai_ban: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Khổ sách (cm)</label>
                                <input type="text" style={styles.inputNarrow} placeholder="19x27" value={formData.kho_sach_cm} onChange={(e) => setFormData({ ...formData, kho_sach_cm: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Số Cutter tác giả</label>
                                <input type="text" style={styles.inputNarrow} placeholder="VD: J25" value={formData.so_cutter_tac_gia} onChange={(e) => setFormData({ ...formData, so_cutter_tac_gia: e.target.value })} />
                            </div>
                        </div>

                        <div style={styles.twoCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Tài liệu kèm theo</label>
                                <input type="text" style={styles.input} placeholder="VD: 1 đĩa CD" value={formData.tai_lieu_kem_theo} onChange={(e) => setFormData({ ...formData, tai_lieu_kem_theo: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Chủ đề</label>
                                <input type="text" style={styles.input} value={formData.chu_de} onChange={(e) => setFormData({ ...formData, chu_de: e.target.value })} placeholder="Nhập chủ đề" />
                            </div>
                        </div>

                        <div style={styles.twoCol}>
                            <div style={styles.field}>
                                <label style={styles.label}>Số chứng từ</label>
                                <input type="text" style={styles.input} value={formData.so_chung_tu} onChange={(e) => setFormData({ ...formData, so_chung_tu: e.target.value })} />
                            </div>
                            <div style={styles.field}>
                                <label style={styles.label}>Ảnh chứng từ</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const f = e.target.files[0];
                                        setAnhChungTu(f);
                                        setPreviewChungTu(URL.createObjectURL(f));
                                    }}
                                    style={styles.input}
                                />
                                {previewChungTu && <img src={previewChungTu} style={styles.previewSmall} />}
                            </div>
                        </div>
                    </div>

                    {/* Upload files */}
                    <div style={{ marginBottom: '30px', padding: '24px', border: '2px solid #e9ecef', borderRadius: '12px', backgroundColor: '#f8f9fa' }}>
                        <h3 style={{ color: '#2c3e50', marginBottom: '24px', fontSize: '20px', fontWeight: '700' }}>📎 Tệp đính kèm</h3>

                        <div style={styles.twoCol}>
                            <div>
                                <label style={styles.label}>Chọn ảnh bìa</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const f = e.target.files[0];
                                        setImageFile(f);
                                        setImagePreview(URL.createObjectURL(f));
                                    }}
                                    style={styles.input}
                                />
                                {imagePreview && <img src={imagePreview} style={styles.previewImg} />}
                            </div>
                            <div>
                                <label style={styles.label}>Chọn file PDF</label>
                                <input type="file" accept="application/pdf" onChange={(e) => setPdfFile(e.target.files[0])} style={styles.input} />
                            </div>
                        </div>
                    </div>

                    <button style={styles.btnPrimary} type="submit" disabled={uploading}>
                        {uploading ? '⏳ Đang lưu...' : '💾 Lưu biên mục'}
                    </button>
                </form>
            </div>
        </div>
    );
}

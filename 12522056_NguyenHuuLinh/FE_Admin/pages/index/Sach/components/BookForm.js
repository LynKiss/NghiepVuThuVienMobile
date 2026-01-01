import React from 'react';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { MultiSelect } from 'primereact/multiselect';
import { Calendar } from 'primereact/calendar';
import { InputTextarea } from 'primereact/inputtextarea';
import { FileUpload } from 'primereact/fileupload';
// Removed: import { styles } from '../styles'; // No longer needed as PrimeFlex classes are used

const BookForm = ({
    selected,
    formData,
    setFormData,
    handleSubmit,
    uploading,
    authorOptions,
    // Removed individual state props, as formData now holds all values
    // ngay_xuat_ban, setNgayXuatBan,
    // thong_tin_ban_quyen, setThongTinBanQuyen,
    // thong_tin_dinh_danh, setThongTinDinhDanh,
    // lop_bat_dau, setLopBatDau,
    // lop_ket_thuc, setLopKetThuc,
    // gia_bia, setGiaBia,
    // kho_sach, setKhoSach,
    // lan_xuat_ban, setLanXuatBan,
    active,
    setImagePreview,
    imagePreview
}) => {
    const onUpload = (event) => {
        const file = event.files[0];
        if (file) {
            setImagePreview(URL.createObjectURL(file));
            setFormData({ ...formData, hinh_bia: file });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formgrid grid p-fluid">
            <div className="col-12 md:col-3 flex flex-column align-items-center justify-content-start">
                <div className="book-image-upload-container mb-3">
                    {imagePreview ? (
                        <img src={imagePreview} alt="Book Cover" className="book-cover-preview" style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                    ) : (
                        <div
                            className="book-image-placeholder"
                            style={{ width: '150px', height: '150px', border: '1px dashed #ccc', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3em', color: '#ccc' }}
                        >
                            📚
                        </div>
                    )}
                </div>
                <FileUpload mode="basic" name="hinh_bia" accept="image/*" maxFileSize={1000000} onSelect={onUpload} auto chooseLabel="Chọn ảnh bìa" className="p-button-sm w-full" />
            </div>

            <div className="col-12 md:col-9">
                <div className="formgrid grid">
                    <div className="field col-12">
                        <label htmlFor="tieu_de" className="font-bold">
                            Nhan đề sách *
                        </label>
                        <InputText id="tieu_de" value={formData.tieu_de} onChange={(e) => setFormData({ ...formData, tieu_de: e.target.value })} required />
                    </div>

                    <div className="field col-12 md:col-6">
                        <label htmlFor="ma_danh_muc" className="font-bold">
                            Danh mục sách
                        </label>
                        <InputText id="ma_danh_muc" value={formData.ma_danh_muc} onChange={(e) => setFormData({ ...formData, ma_danh_muc: e.target.value })} />
                    </div>

                    <div className="field col-12 md:col-6">
                        <label htmlFor="tac_gia" className="font-bold">
                            Tác giả
                        </label>
                        <MultiSelect id="tac_gia" value={formData.tac_gia} options={authorOptions} onChange={(e) => setFormData({ ...formData, tac_gia: e.value })} placeholder="Chọn tác giả" display="chip" />
                    </div>

                    <div className="field col-12">
                        <label htmlFor="mo_ta" className="font-bold">
                            Mô tả ngắn
                        </label>
                        <InputTextarea id="mo_ta" value={formData.mo_ta} onChange={(e) => setFormData({ ...formData, mo_ta: e.target.value })} rows={3} cols={30} />
                    </div>
                </div>
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="ma_nxb" className="font-bold">
                    Nhà xuất bản
                </label>
                <InputText id="ma_nxb" value={formData.ma_nxb} onChange={(e) => setFormData({ ...formData, ma_nxb: e.target.value })} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="ngay_xuat_ban" className="font-bold">
                    Ngày xuất bản
                </label>
                <Calendar id="ngay_xuat_ban" value={formData.ngay_xuat_ban} onChange={(e) => setFormData({ ...formData, ngay_xuat_ban: e.value })} dateFormat="dd/mm/yy" showIcon />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="thong_tin_ban_quyen" className="font-bold">
                    Thông tin bản quyền
                </label>
                <InputText id="thong_tin_ban_quyen" value={formData.thong_tin_ban_quyen} onChange={(e) => setFormData({ ...formData, thong_tin_ban_quyen: e.target.value })} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="thong_tin_dinh_danh" className="font-bold">
                    Thông tin định danh
                </label>
                <InputText id="thong_tin_dinh_danh" value={formData.thong_tin_dinh_danh} onChange={(e) => setFormData({ ...formData, thong_tin_dinh_danh: e.target.value })} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="lop_bat_dau" className="font-bold">
                    Dành cho học sinh từ lớp:
                </label>
                <InputNumber id="lop_bat_dau" value={formData.lop_bat_dau} onValueChange={(e) => setFormData({ ...formData, lop_bat_dau: e.value })} mode="decimal" showButtons min={0} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="lop_ket_thuc" className="font-bold">
                    Đến Lớp:
                </label>
                <InputNumber id="lop_ket_thuc" value={formData.lop_ket_thuc} onValueChange={(e) => setFormData({ ...formData, lop_ket_thuc: e.value })} mode="decimal" showButtons min={0} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="gia_bia" className="font-bold">
                    Giá bìa
                </label>
                <InputNumber id="gia_bia" value={formData.gia_bia} onValueChange={(e) => setFormData({ ...formData, gia_bia: e.value })} mode="currency" currency="VND" locale="vi-VN" />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="so_trang" className="font-bold">
                    Số trang
                </label>
                <InputNumber id="so_trang" value={formData.so_trang} onValueChange={(e) => setFormData({ ...formData, so_trang: e.value })} mode="decimal" showButtons min={0} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="ISBN" className="font-bold">
                    Mã ISBN
                </label>
                <InputText id="ISBN" value={formData.ISBN} onChange={(e) => setFormData({ ...formData, ISBN: e.target.value })} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="kho_sach" className="font-bold">
                    Khổ sách (cm)
                </label>
                <InputText id="kho_sach" value={formData.kho_sach} onChange={(e) => setFormData({ ...formData, kho_sach: e.target.value })} />
            </div>

            <div className="field col-12 md:col-6">
                <label htmlFor="lan_xuat_ban" className="font-bold">
                    Lần xuất bản
                </label>
                <InputNumber id="lan_xuat_ban" value={formData.lan_xuat_ban} onValueChange={(e) => setFormData({ ...formData, lan_xuat_ban: e.value })} mode="decimal" showButtons min={0} />
            </div>

            <div className="col-12 flex justify-content-end">
                <button type="submit" className="p-button p-button-primary" disabled={uploading}>
                    {uploading ? '⏳ Đang xử lý...' : selected ? '💾 Lưu thay đổi' : '➕ Lưu kho'}
                </button>
            </div>
        </form>
    );
};

export default BookForm;

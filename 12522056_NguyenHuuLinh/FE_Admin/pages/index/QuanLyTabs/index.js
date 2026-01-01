import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { TabView, TabPanel } from 'primereact/tabview';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import { Calendar } from 'primereact/calendar';

export default function QuanLyTabs() {
    const [activeTab, setActiveTab] = useState(0);
    const [danhGia, setDanhGia] = useState([]);
    const [hoTro, setHoTro] = useState([]);
    const [nhatKyHeThong, setNhatKyHeThong] = useState([]);
    const [vaiTro, setVaiTro] = useState([]);
    const [trangThaiNguoiDung, setTrangThaiNguoiDung] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [dialogVisible, setDialogVisible] = useState(false);
    const [formData, setFormData] = useState({});
    const [replies, setReplies] = useState([]);
    const [replyDialog, setReplyDialog] = useState(false);
    const [replyForm, setReplyForm] = useState({ noi_dung: '' });
    const toast = useRef(null);

    // Empty objects for forms
    const emptyDanhGia = { ma_sach: '', ma_doc_gia: '', diem: '', binh_luan: '', ngay_danh_gia: null };
    const emptyHoTro = { ma_nguoi_dung: '', tieu_de: '', noi_dung: '', trang_thai: 'Chưa xử lý' };
    const emptyNhatKy = { ma_nguoi_dung: '', thao_tac: '', thoi_gian: null };
    const emptyVaiTro = { ten_vai_tro: '' };
    const emptyTrangThai = { ten_trang_thai: '' };

    // Status options
    const trangThaiOptions = [
        { label: 'Chưa xử lý', value: 'Chưa xử lý' },
        { label: 'Đang xử lý', value: 'Đang xử lý' },
        { label: 'Đã xử lý', value: 'Đã xử lý' }
    ];

    // Fetch data for each tab
    const fetchData = async (tabIndex) => {
        setLoading(true);
        try {
            if (tabIndex === 0) {
                const res = await axiosClient.get('/danh_gia');
                setDanhGia(res.data);
            } else if (tabIndex === 1) {
                const res = await axiosClient.get('/ho_tro');
                setHoTro(res.data);
            } else if (tabIndex === 2) {
                const res = await axiosClient.get('/nhat_ky_he_thong');
                setNhatKyHeThong(res.data);
            } else if (tabIndex === 3) {
                const res = await axiosClient.get('/vai_tro');
                setVaiTro(res.data);
            } else if (tabIndex === 4) {
                const res = await axiosClient.get('/trang-thai-nguoi-dung');
                setTrangThaiNguoiDung(res.data);
            }
        } catch (err) {
            console.error(err);
            setError('Không thể tải dữ liệu.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải dữ liệu.', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData(activeTab);
    }, [activeTab]);

    // Handle delete
    const confirmDelete = (item, endpoint, setData, data) => {
        if (window.confirm('Bạn chắc chắn muốn xóa?')) {
            handleDelete(item, endpoint, setData, data);
        }
    };

    const handleDelete = async (item, endpoint, setData, data) => {
        try {
            const id = item.id || item.ma_danh_gia || item.ma_nhat_ky || item.ma_tb || item.ma_vai_tro || item.ma_trang_thai;
            await axiosClient.delete(`${endpoint}/${id}`);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xóa thành công!', life: 3000 });
            setData(data.filter((d) => d !== item));
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xóa!', life: 3000 });
        }
    };

    // Handle submit
    const handleSubmit = async (endpoint, setData, data, emptyForm) => {
        try {
            if (selectedItem) {
                const id = selectedItem.id || selectedItem.ma_danh_gia || selectedItem.ma_nhat_ky || selectedItem.ma_tb || selectedItem.ma_vai_tro || selectedItem.ma_trang_thai;
                await axiosClient.put(`${endpoint}/${id}`, formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Cập nhật thành công!', life: 3000 });
            } else {
                await axiosClient.post(endpoint, formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Thêm mới thành công!', life: 3000 });
            }
            setDialogVisible(false);
            setFormData(emptyForm);
            setSelectedItem(null);
            fetchData(activeTab);
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi lưu dữ liệu!', life: 3000 });
        }
    };

    // Edit item
    const editItem = (item, emptyForm) => {
        setSelectedItem(item);
        setFormData({ ...item });
        setDialogVisible(true);
    };

    // Open new
    const openNew = (emptyForm) => {
        setSelectedItem(null);
        setFormData(emptyForm);
        setDialogVisible(true);
    };

    // Hide dialog
    const hideDialog = (emptyForm) => {
        setDialogVisible(false);
        setSelectedItem(null);
        setFormData(emptyForm);
    };

    // On input change
    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _formData = { ...formData };
        _formData[name] = val;
        setFormData(_formData);
    };

    // For ho_tro replies
    const fetchReplies = async (hoTroId) => {
        try {
            const res = await axiosClient.get(`/ho_tro/${hoTroId}/replies`);
            setReplies(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddReply = async (hoTroId) => {
        try {
            await axiosClient.post(`/ho_tro/${hoTroId}/replies`, replyForm);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Phản hồi đã được gửi!', life: 3000 });
            setReplyDialog(false);
            setReplyForm({ noi_dung: '' });
            fetchReplies(hoTroId);
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi gửi phản hồi!', life: 3000 });
        }
    };

    // Action body template
    const actionBodyTemplate = (rowData, endpoint, setData, data, isReadOnly = false) => {
        if (isReadOnly) return null;
        return (
            <React.Fragment>
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editItem(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDelete(rowData, endpoint, setData, data)} />
            </React.Fragment>
        );
    };

    // Header with search and add button
    const header = (title, onAdd, isReadOnly = false) => (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">{title}</h4>
            <span className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm kiếm..." />
            </span>
            {!isReadOnly && <Button label="Thêm mới" icon="pi pi-plus" severity="success" onClick={onAdd} />}
        </div>
    );

    // Dialog footer
    const dialogFooter = (onSubmit, onHide) => (
        <React.Fragment>
            <Button label="Hủy" icon="pi pi-times" outlined onClick={onHide} />
            <Button label="Lưu" icon="pi pi-check" onClick={onSubmit} />
        </React.Fragment>
    );

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="grid">
            <Toast ref={toast} />
            <div className="col-12">
                <div className="card">
                    <TabView activeIndex={activeTab} onTabChange={(e) => setActiveTab(e.index)}>
                        <TabPanel header="Đánh giá">
                            <DataTable value={danhGia} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} globalFilter={globalFilter} header={header('Quản lý Đánh giá', () => openNew(emptyDanhGia))} emptyMessage="Không tìm thấy dữ liệu.">
                                <Column field="ma_danh_gia" header="Mã đánh giá" sortable />
                                <Column field="ma_sach" header="Mã sách" sortable />
                                <Column field="ma_doc_gia" header="Mã độc giả" sortable />
                                <Column field="diem" header="Điểm" sortable />
                                <Column field="binh_luan" header="Bình luận" sortable />
                                <Column field="ngay_danh_gia" header="Ngày đánh giá" sortable body={(rowData) => new Date(rowData.ngay_danh_gia).toLocaleDateString('vi-VN')} />
                                <Column body={(rowData) => actionBodyTemplate(rowData, '/danh_gia', setDanhGia, danhGia)} exportable={false} />
                            </DataTable>
                        </TabPanel>
                        <TabPanel header="Hỗ trợ">
                            <DataTable value={hoTro} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} globalFilter={globalFilter} header={header('Quản lý Hỗ trợ', () => openNew(emptyHoTro))} emptyMessage="Không tìm thấy dữ liệu.">
                                <Column field="id" header="ID" sortable />
                                <Column field="ma_nguoi_dung" header="Mã người dùng" sortable />
                                <Column field="tieu_de" header="Tiêu đề" sortable />
                                <Column field="noi_dung" header="Nội dung" sortable />
                                <Column field="trang_thai" header="Trạng thái" sortable />
                                <Column field="ngay_tao" header="Ngày tạo" sortable body={(rowData) => new Date(rowData.ngay_tao).toLocaleDateString('vi-VN')} />
                                <Column
                                    body={(rowData) => (
                                        <React.Fragment>
                                            <Button
                                                icon="pi pi-eye"
                                                rounded
                                                outlined
                                                className="mr-2"
                                                onClick={() => {
                                                    setSelectedItem(rowData);
                                                    fetchReplies(rowData.id);
                                                    setReplyDialog(true);
                                                }}
                                            />
                                            {actionBodyTemplate(rowData, '/ho_tro', setHoTro, hoTro)}
                                        </React.Fragment>
                                    )}
                                    exportable={false}
                                />
                            </DataTable>
                        </TabPanel>
                        <TabPanel header="Nhật ký hệ thống">
                            <DataTable
                                value={nhatKyHeThong}
                                paginator
                                rows={10}
                                rowsPerPageOptions={[5, 10, 25]}
                                globalFilter={globalFilter}
                                header={header('Quản lý Nhật ký hệ thống', () => openNew(emptyNhatKy))}
                                emptyMessage="Không tìm thấy dữ liệu."
                            >
                                <Column field="ma_nhat_ky" header="Mã nhật ký" sortable />
                                <Column field="ma_nguoi_dung" header="Mã người dùng" sortable />
                                <Column field="thao_tac" header="Thao tác" sortable />
                                <Column field="thoi_gian" header="Thời gian" sortable body={(rowData) => new Date(rowData.thoi_gian).toLocaleDateString('vi-VN')} />
                                <Column body={(rowData) => actionBodyTemplate(rowData, '/nhat_ky_he_thong', setNhatKyHeThong, nhatKyHeThong)} exportable={false} />
                            </DataTable>
                        </TabPanel>
                        <TabPanel header="Vai trò">
                            <DataTable value={vaiTro} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} globalFilter={globalFilter} header={header('Quản lý Vai trò', () => openNew(emptyVaiTro))} emptyMessage="Không tìm thấy dữ liệu.">
                                <Column field="ma_vai_tro" header="Mã vai trò" sortable />
                                <Column field="ten_vai_tro" header="Tên vai trò" sortable />
                                <Column body={(rowData) => actionBodyTemplate(rowData, '/vai_tro', setVaiTro, vaiTro)} exportable={false} />
                            </DataTable>
                        </TabPanel>
                        <TabPanel header="Trạng thái người dùng">
                            <DataTable
                                value={trangThaiNguoiDung}
                                paginator
                                rows={10}
                                rowsPerPageOptions={[5, 10, 25]}
                                globalFilter={globalFilter}
                                header={header('Quản lý Trạng thái người dùng', () => openNew(emptyTrangThai))}
                                emptyMessage="Không tìm thấy dữ liệu."
                            >
                                <Column field="ma_trang_thai" header="Mã trạng thái" sortable />
                                <Column field="ten_trang_thai" header="Tên trạng thái" sortable />
                                <Column body={(rowData) => actionBodyTemplate(rowData, '/trang-thai-nguoi-dung', setTrangThaiNguoiDung, trangThaiNguoiDung)} exportable={false} />
                            </DataTable>
                        </TabPanel>
                    </TabView>

                    {/* Dialog for add/edit */}
                    <Dialog
                        visible={dialogVisible}
                        style={{ width: '450px' }}
                        header={selectedItem ? 'Sửa' : 'Thêm mới'}
                        modal
                        className="p-fluid"
                        footer={dialogFooter(
                            () => {
                                if (activeTab === 0) handleSubmit('/danh_gia', setDanhGia, danhGia, emptyDanhGia);
                                else if (activeTab === 1) handleSubmit('/ho_tro', setHoTro, hoTro, emptyHoTro);
                                else if (activeTab === 2) handleSubmit('/nhat_ky_he_thong', setNhatKyHeThong, nhatKyHeThong, emptyNhatKy);
                                else if (activeTab === 3) handleSubmit('/vai_tro', setVaiTro, vaiTro, emptyVaiTro);
                                else if (activeTab === 4) handleSubmit('/trang_thai_nguoi_dung', setTrangThaiNguoiDung, trangThaiNguoiDung, emptyTrangThai);
                            },
                            () => {
                                if (activeTab === 0) hideDialog(emptyDanhGia);
                                else if (activeTab === 1) hideDialog(emptyHoTro);
                                else if (activeTab === 2) hideDialog(emptyNhatKy);
                                else if (activeTab === 3) hideDialog(emptyVaiTro);
                                else if (activeTab === 4) hideDialog(emptyTrangThai);
                            }
                        )}
                        onHide={() => {
                            if (activeTab === 0) hideDialog(emptyDanhGia);
                            else if (activeTab === 1) hideDialog(emptyHoTro);
                            else if (activeTab === 2) hideDialog(emptyNhatKy);
                            else if (activeTab === 3) hideDialog(emptyVaiTro);
                            else if (activeTab === 4) hideDialog(emptyTrangThai);
                        }}
                    >
                        {activeTab === 0 && (
                            <>
                                <div className="field">
                                    <label>Mã sách</label>
                                    <InputText value={formData.ma_sach} onChange={(e) => onInputChange(e, 'ma_sach')} />
                                </div>
                                <div className="field">
                                    <label>Mã độc giả</label>
                                    <InputText value={formData.ma_doc_gia} onChange={(e) => onInputChange(e, 'ma_doc_gia')} />
                                </div>
                                <div className="field">
                                    <label>Điểm</label>
                                    <InputText value={formData.diem} onChange={(e) => onInputChange(e, 'diem')} />
                                </div>
                                <div className="field">
                                    <label>Bình luận</label>
                                    <InputTextarea value={formData.binh_luan} onChange={(e) => onInputChange(e, 'binh_luan')} />
                                </div>
                                <div className="field">
                                    <label>Ngày đánh giá</label>
                                    <Calendar value={formData.ngay_danh_gia} onChange={(e) => setFormData({ ...formData, ngay_danh_gia: e.value })} />
                                </div>
                            </>
                        )}
                        {activeTab === 1 && (
                            <>
                                <div className="field">
                                    <label>Mã người dùng</label>
                                    <InputText value={formData.ma_nguoi_dung} onChange={(e) => onInputChange(e, 'ma_nguoi_dung')} />
                                </div>
                                <div className="field">
                                    <label>Tiêu đề</label>
                                    <InputText value={formData.tieu_de} onChange={(e) => onInputChange(e, 'tieu_de')} />
                                </div>
                                <div className="field">
                                    <label>Nội dung</label>
                                    <InputTextarea value={formData.noi_dung} onChange={(e) => onInputChange(e, 'noi_dung')} />
                                </div>
                                <div className="field">
                                    <label>Trạng thái</label>
                                    <Dropdown value={formData.trang_thai} options={trangThaiOptions} onChange={(e) => setFormData({ ...formData, trang_thai: e.value })} />
                                </div>
                            </>
                        )}
                        {activeTab === 2 && (
                            <>
                                <div className="field">
                                    <label>Mã người dùng</label>
                                    <InputText value={formData.ma_nguoi_dung} onChange={(e) => onInputChange(e, 'ma_nguoi_dung')} />
                                </div>
                                <div className="field">
                                    <label>Thao tác</label>
                                    <InputText value={formData.thao_tac} onChange={(e) => onInputChange(e, 'thao_tac')} />
                                </div>
                                <div className="field">
                                    <label>Thời gian</label>
                                    <Calendar value={formData.thoi_gian} onChange={(e) => setFormData({ ...formData, thoi_gian: e.value })} />
                                </div>
                            </>
                        )}
                        {activeTab === 3 && (
                            <>
                                <div className="field">
                                    <label>Tên vai trò</label>
                                    <InputText value={formData.ten_vai_tro} onChange={(e) => onInputChange(e, 'ten_vai_tro')} />
                                </div>
                            </>
                        )}
                        {activeTab === 4 && (
                            <>
                                <div className="field">
                                    <label>Tên trạng thái</label>
                                    <InputText value={formData.ten_trang_thai} onChange={(e) => onInputChange(e, 'ten_trang_thai')} />
                                </div>
                            </>
                        )}
                    </Dialog>

                    {/* Reply Dialog for Ho Tro */}
                    <Dialog visible={replyDialog} style={{ width: '600px' }} header="Phản hồi hỗ trợ" modal className="p-fluid" onHide={() => setReplyDialog(false)}>
                        <h3>{selectedItem?.tieu_de}</h3>
                        <p>{selectedItem?.noi_dung}</p>
                        <h4>Phản hồi:</h4>
                        <DataTable value={replies} paginator rows={5} emptyMessage="Không có phản hồi.">
                            <Column field="noi_dung" header="Nội dung" />
                            <Column field="ngay_tao" header="Ngày tạo" body={(rowData) => new Date(rowData.ngay_tao).toLocaleDateString('vi-VN')} />
                        </DataTable>
                        <div className="field">
                            <label>Thêm phản hồi</label>
                            <InputTextarea value={replyForm.noi_dung} onChange={(e) => setReplyForm({ noi_dung: e.target.value })} />
                        </div>
                        <Button label="Gửi" onClick={() => handleAddReply(selectedItem.id)} />
                    </Dialog>
                </div>
            </div>
        </div>
    );
}

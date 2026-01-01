import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { InputTextarea } from 'primereact/inputtextarea';

export default function QuanLyNguoiDung() {
    const [users, setUsers] = useState([]);
    const [vaiTro, setVaiTro] = useState([]);
    const [trangThai, setTrangThai] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [userDialog, setUserDialog] = useState(false);
    const [viewDialog, setViewDialog] = useState(false);
    const [formData, setFormData] = useState({});
    const [editMode, setEditMode] = useState(false);
    const toast = useRef(null);

    // Empty form
    const emptyUser = {
        ho_ten: '',
        email: '',
        mat_khau: '',
        ngay_sinh: null,
        gioi_tinh: '',
        dia_chi: '',
        so_dien_thoai: '',
        ma_vai_tro: null,
        han_the: null,
        ma_trang_thai: null,
        avatar: null
    };

    // Options
    const gioiTinhOptions = [
        { label: 'Nam', value: 'Nam' },
        { label: 'Nữ', value: 'Nữ' }
    ];

    // 🟢 Load danh sách người dùng, vai trò, trạng thái
    const fetchUsers = async () => {
        try {
            const res = await axiosClient.get('/nguoi_dung');
            setUsers(res.data);
        } catch (err) {
            console.error('Lỗi khi tải dữ liệu:', err);
            setError('Không thể tải danh sách người dùng.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách người dùng.', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    const fetchVaiTro = async () => {
        try {
            const res = await axiosClient.get('/vai_tro');
            setVaiTro(res.data);
        } catch (err) {
            console.error('Lỗi khi tải vai trò:', err);
        }
    };

    const fetchTrangThai = async () => {
        try {
            const res = await axiosClient.get('/trang_thai_nguoi_dung');
            setTrangThai(res.data);
        } catch (err) {
            console.error('Lỗi khi tải trạng thái:', err);
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchVaiTro();
        fetchTrangThai();
    }, []);

    // 🔴 Xóa người dùng
    const confirmDeleteUser = (user) => {
        setSelectedUser(user);
        if (window.confirm(`Bạn chắc chắn muốn xoá người dùng ${user.ho_ten}?`)) {
            handleDelete(user.ma_nguoi_dung);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axiosClient.delete(`/nguoi_dung/${id}`);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xoá người dùng thành công!', life: 3000 });
            fetchUsers();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xoá người dùng!', life: 3000 });
        }
    };

    // 🟡 Khi chọn chi tiết
    const viewUser = (user) => {
        setSelectedUser(user);
        setUserDialog(true);
    };

    // Edit user
    const editUser = (user) => {
        setSelectedUser(user);
        setFormData({ ...user });
        setEditMode(true);
        setViewDialog(true);
    };

    // Open new user
    const openNew = () => {
        setSelectedUser(null);
        setFormData(emptyUser);
        setEditMode(false);
        setViewDialog(true);
    };

    const hideDialog = () => {
        setUserDialog(false);
        setViewDialog(false);
        setSelectedUser(null);
        setFormData(emptyUser);
        setEditMode(false);
    };

    // On input change
    const onInputChange = (e, name) => {
        let val;
        if (e && e.target) {
            val = e.target.value;
        } else {
            val = e;
        }
        let _formData = { ...formData };
        _formData[name] = val;
        setFormData(_formData);
    };

    // Handle submit
    const handleSubmit = async () => {
        try {
            if (editMode) {
                await axiosClient.put(`/nguoi_dung/${selectedUser.ma_nguoi_dung}`, formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Cập nhật người dùng thành công!', life: 3000 });
            } else {
                await axiosClient.post('/nguoi_dung', formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Thêm người dùng thành công!', life: 3000 });
            }
            hideDialog();
            fetchUsers();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi lưu dữ liệu!', life: 3000 });
        }
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Quản lý Người Dùng</h4>
            <span className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm kiếm..." />
            </span>
            <Button label="Thêm mới" icon="pi pi-plus" severity="success" onClick={openNew} />
        </div>
    );

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-eye" rounded outlined className="mr-2" onClick={() => viewUser(rowData)} />
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editUser(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteUser(rowData)} />
            </React.Fragment>
        );
    };

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    const userDialogFooter = (
        <React.Fragment>
            <Button label="Đóng" icon="pi pi-times" outlined onClick={hideDialog} />
        </React.Fragment>
    );

    return (
        <div className="grid">
            <Toast ref={toast} />
            <div className="col-12">
                <div className="card">
                    <DataTable value={users} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} dataKey="ma_nguoi_dung" globalFilter={globalFilter} header={header} emptyMessage="Không tìm thấy người dùng nào.">
                        <Column field="ma_nguoi_dung" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                        <Column field="ho_ten" header="Họ tên" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="email" header="Email" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="gioi_tinh" header="Giới tính" sortable style={{ minWidth: '10rem' }}></Column>
                        <Column field="dia_chi" header="Địa chỉ" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="ma_vai_tro" header="Vai trò" sortable style={{ minWidth: '10rem' }}></Column>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                    </DataTable>

                    <Dialog visible={userDialog} style={{ width: '450px' }} header="Chi Tiết Người Dùng" modal className="p-fluid" footer={userDialogFooter} onHide={hideDialog}>
                        {selectedUser && (
                            <div>
                                <div className="field">
                                    <label className="font-bold">Mã:</label>
                                    <p>{selectedUser.ma_nguoi_dung}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Họ tên:</label>
                                    <p>{selectedUser.ho_ten}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Email:</label>
                                    <p>{selectedUser.email}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Giới tính:</label>
                                    <p>{selectedUser.gioi_tinh}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Địa chỉ:</label>
                                    <p>{selectedUser.dia_chi}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Số điện thoại:</label>
                                    <p>{selectedUser.so_dien_thoai}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Ngày sinh:</label>
                                    <p>{selectedUser.ngay_sinh}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Hạn thẻ:</label>
                                    <p>{selectedUser.han_the}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Vai trò:</label>
                                    <p>{selectedUser.ma_vai_tro}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Trạng thái:</label>
                                    <p>{selectedUser.ma_trang_thai}</p>
                                </div>
                            </div>
                        )}
                    </Dialog>

                    <Dialog visible={viewDialog} style={{ width: '600px' }} header={editMode ? 'Chỉnh sửa Người Dùng' : 'Thêm Người Dùng'} modal className="p-fluid" onHide={hideDialog}>
                        <div className="formgrid grid">
                            <div className="field col-12">
                                <label htmlFor="ho_ten">Họ tên</label>
                                <InputText id="ho_ten" value={formData.ho_ten || ''} onChange={(e) => onInputChange(e, 'ho_ten')} required autoFocus />
                            </div>
                            <div className="field col-12">
                                <label htmlFor="email">Email</label>
                                <InputText id="email" value={formData.email || ''} onChange={(e) => onInputChange(e, 'email')} required />
                            </div>
                            {!editMode && (
                                <div className="field col-12">
                                    <label htmlFor="mat_khau">Mật khẩu</label>
                                    <InputText id="mat_khau" type="password" value={formData.mat_khau || ''} onChange={(e) => onInputChange(e, 'mat_khau')} required />
                                </div>
                            )}
                            <div className="field col-6">
                                <label htmlFor="ngay_sinh">Ngày sinh</label>
                                <Calendar id="ngay_sinh" value={formData.ngay_sinh ? new Date(formData.ngay_sinh) : null} onChange={(e) => onInputChange(e, 'ngay_sinh')} dateFormat="yy-mm-dd" />
                            </div>
                            <div className="field col-6">
                                <label htmlFor="gioi_tinh">Giới tính</label>
                                <Dropdown id="gioi_tinh" value={formData.gioi_tinh || ''} options={gioiTinhOptions} onChange={(e) => onInputChange(e, 'gioi_tinh')} placeholder="Chọn giới tính" />
                            </div>
                            <div className="field col-12">
                                <label htmlFor="dia_chi">Địa chỉ</label>
                                <InputTextarea id="dia_chi" value={formData.dia_chi || ''} onChange={(e) => onInputChange(e, 'dia_chi')} rows={3} />
                            </div>
                            <div className="field col-6">
                                <label htmlFor="so_dien_thoai">Số điện thoại</label>
                                <InputText id="so_dien_thoai" value={formData.so_dien_thoai || ''} onChange={(e) => onInputChange(e, 'so_dien_thoai')} />
                            </div>
                            <div className="field col-6">
                                <label htmlFor="ma_vai_tro">Vai trò</label>
                                <Dropdown id="ma_vai_tro" value={formData.ma_vai_tro || null} options={vaiTro.map((v) => ({ label: v.ten_vai_tro, value: v.ma_vai_tro }))} onChange={(e) => onInputChange(e, 'ma_vai_tro')} placeholder="Chọn vai trò" />
                            </div>
                            <div className="field col-6">
                                <label htmlFor="han_the">Hạn thẻ</label>
                                <Calendar id="han_the" value={formData.han_the ? new Date(formData.han_the) : null} onChange={(e) => onInputChange(e, 'han_the')} dateFormat="yy-mm-dd" />
                            </div>
                            <div className="field col-6">
                                <label htmlFor="ma_trang_thai">Trạng thái</label>
                                <Dropdown
                                    id="ma_trang_thai"
                                    value={formData.ma_trang_thai || null}
                                    options={trangThai.map((t) => ({ label: t.ten_trang_thai, value: t.ma_trang_thai }))}
                                    onChange={(e) => onInputChange(e, 'ma_trang_thai')}
                                    placeholder="Chọn trạng thái"
                                />
                            </div>
                        </div>
                        <div className="flex justify-content-end mt-3">
                            <Button label="Hủy" icon="pi pi-times" outlined onClick={hideDialog} />
                            <Button label="Lưu" icon="pi pi-check" onClick={handleSubmit} />
                        </div>
                    </Dialog>
                </div>
            </div>
        </div>
    );
}

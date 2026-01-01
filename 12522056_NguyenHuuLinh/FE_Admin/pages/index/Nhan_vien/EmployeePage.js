import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';

export default function QuanLyNguoiDung() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [userDialog, setUserDialog] = useState(false);
    const toast = useRef(null);

    // 🟢 Load danh sách người dùng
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

    useEffect(() => {
        fetchUsers();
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

    const hideDialog = () => {
        setUserDialog(false);
        setSelectedUser(null);
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Quản lý Người Dùng</h4>
            <span className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm kiếm..." />
            </span>
        </div>
    );

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-eye" rounded outlined className="mr-2" onClick={() => viewUser(rowData)} />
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
                            </div>
                        )}
                    </Dialog>
                </div>
            </div>
        </div>
    );
}

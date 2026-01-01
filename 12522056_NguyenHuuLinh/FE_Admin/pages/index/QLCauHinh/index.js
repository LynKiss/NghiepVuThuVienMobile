import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';

export default function QuanLyCauHinh() {
    const [cauHinh, setCauHinh] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [viewDialog, setViewDialog] = useState(false);
    const [editDialog, setEditDialog] = useState(false);
    const [formData, setFormData] = useState({});
    const [editMode, setEditMode] = useState(false);
    const toast = useRef(null);

    // Empty form
    const emptyCauHinh = {
        ten_key: '',
        gia_tri: ''
    };

    // Fetch data
    const fetchCauHinh = async () => {
        try {
            const res = await axiosClient.get('/cau_hinh');
            setCauHinh(res.data);
        } catch (err) {
            console.error('Lỗi khi tải cấu hình:', err);
            setError('Không thể tải danh sách cấu hình.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách cấu hình.', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCauHinh();
    }, []);

    // CRUD functions
    const viewItem = (item) => {
        setSelectedItem(item);
        setViewDialog(true);
    };

    const editItem = (item) => {
        setSelectedItem(item);
        setFormData({ ...item });
        setEditMode(true);
        setEditDialog(true);
    };

    const openNew = () => {
        setSelectedItem(null);
        setFormData(emptyCauHinh);
        setEditMode(false);
        setEditDialog(true);
    };

    const hideDialog = () => {
        setViewDialog(false);
        setEditDialog(false);
        setSelectedItem(null);
        setFormData(emptyCauHinh);
        setEditMode(false);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _formData = { ...formData };
        _formData[name] = val;
        setFormData(_formData);
    };

    const handleSubmit = async () => {
        try {
            if (editMode) {
                await axiosClient.put(`/cau_hinh/${selectedItem.ten_key}`, formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Cập nhật cấu hình thành công!', life: 3000 });
            } else {
                await axiosClient.post('/cau_hinh', formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Thêm cấu hình thành công!', life: 3000 });
            }
            hideDialog();
            fetchCauHinh();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi lưu dữ liệu!', life: 3000 });
        }
    };

    const confirmDelete = (item) => {
        if (window.confirm(`Bạn chắc chắn muốn xóa cấu hình ${item.ten_key}?`)) {
            handleDelete(item);
        }
    };

    const handleDelete = async (item) => {
        try {
            await axiosClient.delete(`/cau_hinh/${item.ten_key}`);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Xóa cấu hình thành công!', life: 3000 });
            fetchCauHinh();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xóa cấu hình!', life: 3000 });
        }
    };

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-eye" rounded outlined className="mr-2" onClick={() => viewItem(rowData)} />
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editItem(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDelete(rowData)} />
            </React.Fragment>
        );
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Quản lý Cấu Hình</h4>
            <span className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm kiếm..." />
            </span>
            <Button label="Thêm mới" icon="pi pi-plus" severity="success" onClick={openNew} />
        </div>
    );

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="grid">
            <Toast ref={toast} />
            <div className="col-12">
                <div className="card">
                    <DataTable value={cauHinh} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} dataKey="ten_key" globalFilter={globalFilter} header={header} emptyMessage="Không tìm thấy cấu hình nào.">
                        <Column field="ten_key" header="Tên Key" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="gia_tri" header="Giá Trị" sortable style={{ minWidth: '20rem' }}></Column>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                    </DataTable>

                    {/* View Dialog */}
                    <Dialog visible={viewDialog} style={{ width: '450px' }} header="Chi Tiết Cấu Hình" modal className="p-fluid" footer={<Button label="Đóng" icon="pi pi-times" outlined onClick={hideDialog} />} onHide={hideDialog}>
                        {selectedItem && (
                            <div>
                                <div className="field">
                                    <label className="font-bold">Tên Key:</label>
                                    <p>{selectedItem.ten_key}</p>
                                </div>
                                <div className="field">
                                    <label className="font-bold">Giá Trị:</label>
                                    <p>{selectedItem.gia_tri}</p>
                                </div>
                            </div>
                        )}
                    </Dialog>

                    {/* Edit/Add Dialog */}
                    <Dialog visible={editDialog} style={{ width: '500px' }} header={editMode ? 'Chỉnh sửa Cấu Hình' : 'Thêm Cấu Hình'} modal className="p-fluid" onHide={hideDialog}>
                        <div className="formgrid grid">
                            <div className="field col-12">
                                <label htmlFor="ten_key">Tên Key *</label>
                                <InputText id="ten_key" value={formData.ten_key || ''} onChange={(e) => onInputChange(e, 'ten_key')} required autoFocus />
                            </div>
                            <div className="field col-12">
                                <label htmlFor="gia_tri">Giá Trị</label>
                                <InputText id="gia_tri" value={formData.gia_tri || ''} onChange={(e) => onInputChange(e, 'gia_tri')} />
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

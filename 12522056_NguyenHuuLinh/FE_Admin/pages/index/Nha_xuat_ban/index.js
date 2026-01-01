import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';

export default function QuanLyNhaXuatBan() {
    const [publishers, setPublishers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedPublisher, setSelectedPublisher] = useState(null);
    const [publisherDialog, setPublisherDialog] = useState(false);
    const [formData, setFormData] = useState({
        ten_nxb: '',
        dia_chi: '',
        so_dien_thoai: '',
        email: ''
    });
    const toast = useRef(null);

    const emptyPublisher = {
        ten_nxb: '',
        dia_chi: '',
        so_dien_thoai: '',
        email: ''
    };

    // 🔹 Load danh sách nhà xuất bản
    const fetchPublishers = async () => {
        try {
            const res = await axiosClient.get('/nha_xuat_ban');
            console.log('📦 Dữ liệu NXB:', res.data);
            setPublishers(res.data);
        } catch (err) {
            console.error('❌ Lỗi tải dữ liệu:', err);
            setError('Không thể tải danh sách nhà xuất bản.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách nhà xuất bản.', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPublishers();
    }, []);

    // 🔹 Xóa
    const confirmDeletePublisher = (publisher) => {
        setSelectedPublisher(publisher);
        // In a real app, you'd show a confirmation dialog here
        if (window.confirm(`Bạn chắc chắn muốn xoá nhà xuất bản ${publisher.ten_nxb}?`)) {
            handleDelete(publisher.ma_nxb);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axiosClient.delete(`/nha_xuat_ban/${id}`);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xoá nhà xuất bản thành công!', life: 3000 });
            fetchPublishers();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xoá nhà xuất bản!', life: 3000 });
        }
    };

    // 🔹 Thêm hoặc cập nhật
    const handleSubmit = async () => {
        try {
            if (selectedPublisher) {
                await axiosClient.put(`/nha_xuat_ban/${selectedPublisher.ma_nxb}`, formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Cập nhật nhà xuất bản thành công!', life: 3000 });
            } else {
                await axiosClient.post('/nha_xuat_ban', formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Thêm nhà xuất bản mới thành công!', life: 3000 });
            }
            setPublisherDialog(false);
            setFormData(emptyPublisher);
            setSelectedPublisher(null);
            fetchPublishers();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi lưu dữ liệu nhà xuất bản!', life: 3000 });
        }
    };

    // 🔹 Khi chọn sửa
    const editPublisher = (publisher) => {
        setSelectedPublisher(publisher);
        setFormData({ ...publisher });
        setPublisherDialog(true);
    };

    const openNew = () => {
        setSelectedPublisher(null);
        setFormData(emptyPublisher);
        setPublisherDialog(true);
    };

    const hideDialog = () => {
        setPublisherDialog(false);
        setSelectedPublisher(null);
        setFormData(emptyPublisher);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _formData = { ...formData };
        _formData[`${name}`] = val;
        setFormData(_formData);
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Quản lý Nhà Xuất Bản</h4>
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
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editPublisher(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeletePublisher(rowData)} />
            </React.Fragment>
        );
    };

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    const publisherDialogFooter = (
        <React.Fragment>
            <Button label="Hủy" icon="pi pi-times" outlined onClick={hideDialog} />
            <Button label="Lưu" icon="pi pi-check" onClick={handleSubmit} />
        </React.Fragment>
    );

    return (
        <div className="grid">
            <Toast ref={toast} />
            <div className="col-12">
                <div className="card">
                    <DataTable value={publishers} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} dataKey="ma_nxb" globalFilter={globalFilter} header={header} emptyMessage="Không tìm thấy nhà xuất bản nào.">
                        <Column field="ma_nxb" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                        <Column field="ten_nxb" header="Tên nhà xuất bản" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="dia_chi" header="Địa chỉ" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="so_dien_thoai" header="Số điện thoại" sortable style={{ minWidth: '12rem' }}></Column>
                        <Column field="email" header="Email" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                    </DataTable>

                    <Dialog visible={publisherDialog} style={{ width: '450px' }} header={selectedPublisher ? 'Sửa Nhà Xuất Bản' : 'Thêm Nhà Xuất Bản'} modal className="p-fluid" footer={publisherDialogFooter} onHide={hideDialog}>
                        <div className="field">
                            <label htmlFor="ten_nxb" className="font-bold">
                                Tên nhà xuất bản
                            </label>
                            <InputText id="ten_nxb" value={formData.ten_nxb} onChange={(e) => onInputChange(e, 'ten_nxb')} required autoFocus className={formData.ten_nxb ? '' : 'p-invalid'} />
                            {!formData.ten_nxb && <small className="p-error">Tên nhà xuất bản là bắt buộc.</small>}
                        </div>
                        <div className="field">
                            <label htmlFor="dia_chi" className="font-bold">
                                Địa chỉ
                            </label>
                            <InputText id="dia_chi" value={formData.dia_chi} onChange={(e) => onInputChange(e, 'dia_chi')} />
                        </div>
                        <div className="field">
                            <label htmlFor="so_dien_thoai" className="font-bold">
                                Số điện thoại
                            </label>
                            <InputText id="so_dien_thoai" value={formData.so_dien_thoai} onChange={(e) => onInputChange(e, 'so_dien_thoai')} />
                        </div>
                        <div className="field">
                            <label htmlFor="email" className="font-bold">
                                Email
                            </label>
                            <InputText id="email" value={formData.email} onChange={(e) => onInputChange(e, 'email')} />
                        </div>
                    </Dialog>
                </div>
            </div>
        </div>
    );
}

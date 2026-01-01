import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';

export default function QuanLyNhaCungCap() {
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [supplierDialog, setSupplierDialog] = useState(false);
    const [formData, setFormData] = useState({
        ten_ncc: '',
        dia_chi: '',
        so_dien_thoai: '',
        email: ''
    });
    const toast = useRef(null);

    const emptySupplier = {
        ten_ncc: '',
        dia_chi: '',
        so_dien_thoai: '',
        email: ''
    };

    // 🔹 Load danh sách nhà cung cấp
    const fetchSuppliers = async () => {
        try {
            const res = await axiosClient.get('/nha_cung_cap');
            console.log('📦 Dữ liệu nhà cung cấp:', res.data);
            setSuppliers(res.data);
        } catch (err) {
            console.error('❌ Lỗi tải dữ liệu:', err);
            setError('Không thể tải danh sách nhà cung cấp.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách nhà cung cấp.', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSuppliers();
    }, []);

    // 🔹 Xóa
    const confirmDeleteSupplier = (supplier) => {
        setSelectedSupplier(supplier);
        if (window.confirm(`Bạn chắc chắn muốn xoá nhà cung cấp ${supplier.ten_ncc}?`)) {
            handleDelete(supplier.ma_ncc);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axiosClient.delete(`/nha_cung_cap/${id}`);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xoá nhà cung cấp thành công!', life: 3000 });
            fetchSuppliers();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xoá nhà cung cấp!', life: 3000 });
        }
    };

    // 🔹 Thêm hoặc cập nhật
    const handleSubmit = async () => {
        try {
            if (selectedSupplier) {
                await axiosClient.put(`/nha_cung_cap/${selectedSupplier.ma_ncc}`, formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Cập nhật nhà cung cấp thành công!', life: 3000 });
            } else {
                await axiosClient.post('/nha_cung_cap', formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Thêm nhà cung cấp mới thành công!', life: 3000 });
            }
            setSupplierDialog(false);
            setFormData(emptySupplier);
            setSelectedSupplier(null);
            fetchSuppliers();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi lưu dữ liệu nhà cung cấp!', life: 3000 });
        }
    };

    // 🔹 Khi chọn sửa
    const editSupplier = (supplier) => {
        setSelectedSupplier(supplier);
        setFormData({ ...supplier });
        setSupplierDialog(true);
    };

    const openNew = () => {
        setSelectedSupplier(null);
        setFormData(emptySupplier);
        setSupplierDialog(true);
    };

    const hideDialog = () => {
        setSupplierDialog(false);
        setSelectedSupplier(null);
        setFormData(emptySupplier);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _formData = { ...formData };
        _formData[`${name}`] = val;
        setFormData(_formData);
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Quản lý Nhà Cung Cấp</h4>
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
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editSupplier(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteSupplier(rowData)} />
            </React.Fragment>
        );
    };

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    const supplierDialogFooter = (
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
                    <DataTable value={suppliers} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} dataKey="ma_ncc" globalFilter={globalFilter} header={header} emptyMessage="Không tìm thấy nhà cung cấp nào.">
                        <Column field="ma_ncc" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                        <Column field="ten_ncc" header="Tên nhà cung cấp" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="dia_chi" header="Địa chỉ" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="so_dien_thoai" header="Số điện thoại" sortable style={{ minWidth: '12rem' }}></Column>
                        <Column field="email" header="Email" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                    </DataTable>

                    <Dialog visible={supplierDialog} style={{ width: '450px' }} header={selectedSupplier ? 'Sửa Nhà Cung Cấp' : 'Thêm Nhà Cung Cấp'} modal className="p-fluid" footer={supplierDialogFooter} onHide={hideDialog}>
                        <div className="field">
                            <label htmlFor="ten_ncc" className="font-bold">
                                Tên nhà cung cấp
                            </label>
                            <InputText id="ten_ncc" value={formData.ten_ncc} onChange={(e) => onInputChange(e, 'ten_ncc')} required autoFocus className={formData.ten_ncc ? '' : 'p-invalid'} />
                            {!formData.ten_ncc && <small className="p-error">Tên nhà cung cấp là bắt buộc.</small>}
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

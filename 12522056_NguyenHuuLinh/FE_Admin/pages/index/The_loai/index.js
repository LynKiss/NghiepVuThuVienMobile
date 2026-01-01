import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';

export default function QuanLyTheLoai() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [categoryDialog, setCategoryDialog] = useState(false);
    const [formData, setFormData] = useState({
        ten_the_loai: ''
    });
    const toast = useRef(null);

    const emptyCategory = {
        ten_the_loai: ''
    };

    // 🔹 Load danh sách thể loại
    const fetchCategories = async () => {
        try {
            const res = await axiosClient.get('/the_loai');
            console.log('📦 Dữ liệu thể loại:', res.data);
            setCategories(res.data);
        } catch (err) {
            console.error('❌ Lỗi tải dữ liệu:', err);
            setError('Không thể tải danh sách thể loại.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách thể loại.', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // 🔹 Xóa
    const confirmDeleteCategory = (category) => {
        setSelectedCategory(category);
        if (window.confirm(`Bạn chắc chắn muốn xoá thể loại ${category.ten_the_loai}?`)) {
            handleDelete(category.ma_the_loai);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axiosClient.delete(`/the_loai/${id}`);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xoá thể loại thành công!', life: 3000 });
            fetchCategories();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xoá thể loại!', life: 3000 });
        }
    };

    // 🔹 Thêm hoặc cập nhật
    const handleSubmit = async () => {
        try {
            if (selectedCategory) {
                await axiosClient.put(`/the_loai/${selectedCategory.ma_the_loai}`, formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Cập nhật thể loại thành công!', life: 3000 });
            } else {
                await axiosClient.post('/the_loai', formData);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Thêm thể loại mới thành công!', life: 3000 });
            }
            setCategoryDialog(false);
            setFormData(emptyCategory);
            setSelectedCategory(null);
            fetchCategories();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi lưu dữ liệu thể loại!', life: 3000 });
        }
    };

    // 🔹 Khi chọn sửa
    const editCategory = (category) => {
        setSelectedCategory(category);
        setFormData({ ...category });
        setCategoryDialog(true);
    };

    const openNew = () => {
        setSelectedCategory(null);
        setFormData(emptyCategory);
        setCategoryDialog(true);
    };

    const hideDialog = () => {
        setCategoryDialog(false);
        setSelectedCategory(null);
        setFormData(emptyCategory);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _formData = { ...formData };
        _formData[`${name}`] = val;
        setFormData(_formData);
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Quản lý Thể Loại</h4>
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
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editCategory(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteCategory(rowData)} />
            </React.Fragment>
        );
    };

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    const categoryDialogFooter = (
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
                    <DataTable value={categories} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} dataKey="ma_the_loai" globalFilter={globalFilter} header={header} emptyMessage="Không tìm thấy thể loại nào.">
                        <Column field="ma_the_loai" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                        <Column field="ten_the_loai" header="Tên thể loại" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                    </DataTable>

                    <Dialog visible={categoryDialog} style={{ width: '450px' }} header={selectedCategory ? 'Sửa Thể Loại' : 'Thêm Thể Loại'} modal className="p-fluid" footer={categoryDialogFooter} onHide={hideDialog}>
                        <div className="field">
                            <label htmlFor="ten_the_loai" className="font-bold">
                                Tên thể loại
                            </label>
                            <InputText id="ten_the_loai" value={formData.ten_the_loai} onChange={(e) => onInputChange(e, 'ten_the_loai')} required autoFocus className={formData.ten_the_loai ? '' : 'p-invalid'} />
                            {!formData.ten_the_loai && <small className="p-error">Tên thể loại là bắt buộc.</small>}
                        </div>
                    </Dialog>
                </div>
            </div>
        </div>
    );
}

import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { InputNumber } from 'primereact/inputnumber';
import { TabView, TabPanel } from 'primereact/tabview';

export default function QuanLyTabs() {
    const [banSaoSach, setBanSaoSach] = useState([]);
    const [bienMucTacGia, setBienMucTacGia] = useState([]);
    const [bienMucTaiLieu, setBienMucTaiLieu] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [viewDialog, setViewDialog] = useState(false);
    const [editDialog, setEditDialog] = useState(false);
    const [formData, setFormData] = useState({});
    const [editMode, setEditMode] = useState(false);
    const [currentTab, setCurrentTab] = useState(0); // 0: ban_sao_sach, 1: tac_gia, 2: tai_lieu
    const toast = useRef(null);

    // Empty forms
    const emptyBanSaoSach = {
        ma_sach: '',
        ma_vach: '',
        rfid: '',
        tinh_trang: 'còn',
        vi_tri: '',
        ngay_mua: null,
        gia_mua: null
    };

    const emptyTacGia = {
        ma_bien_muc: '',
        ten_tac_gia: ''
    };

    const emptyTaiLieu = {
        ma_bien_muc: '',
        ten_file: '',
        duong_dan: '',
        loai_file: 'pdf',
        ngay_tao: null
    };

    // Options
    const tinhTrangOptions = [
        { label: 'Còn', value: 'còn' },
        { label: 'Đang mượn', value: 'đang_mượn' },
        { label: 'Đặt trước', value: 'đặt_trước' },
        { label: 'Hỏng', value: 'hỏng' },
        { label: 'Mất', value: 'mất' }
    ];

    const loaiFileOptions = [
        { label: 'PDF', value: 'pdf' },
        { label: 'Image', value: 'image' },
        { label: 'Video', value: 'video' },
        { label: 'Khác', value: 'khac' }
    ];

    // Fetch data
    const fetchBanSaoSach = async () => {
        try {
            const res = await axiosClient.get('/ban_sao_sach');
            setBanSaoSach(res.data);
        } catch (err) {
            console.error('Lỗi khi tải bản sao sách:', err);
            setError('Không thể tải danh sách bản sao sách.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách bản sao sách.', life: 3000 });
        }
    };

    const fetchBienMucTacGia = async () => {
        try {
            const res = await axiosClient.get('/bien_muc_tac_gia');
            setBienMucTacGia(res.data);
        } catch (err) {
            console.error('Lỗi khi tải biên mục tác giả:', err);
            setError('Không thể tải danh sách biên mục tác giả.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách biên mục tác giả.', life: 3000 });
        }
    };

    const fetchBienMucTaiLieu = async () => {
        try {
            const res = await axiosClient.get('/bien_muc_tai_lieu_dinh_kem');
            setBienMucTaiLieu(res.data);
        } catch (err) {
            console.error('Lỗi khi tải biên mục tài liệu:', err);
            setError('Không thể tải danh sách biên mục tài liệu.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách biên mục tài liệu.', life: 3000 });
        }
    };

    useEffect(() => {
        fetchBanSaoSach();
        fetchBienMucTacGia();
        fetchBienMucTaiLieu();
        setLoading(false);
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
        if (currentTab === 0) setFormData(emptyBanSaoSach);
        else if (currentTab === 1) setFormData(emptyTacGia);
        else setFormData(emptyTaiLieu);
        setEditMode(false);
        setEditDialog(true);
    };

    const hideDialog = () => {
        setViewDialog(false);
        setEditDialog(false);
        setSelectedItem(null);
        setFormData({});
        setEditMode(false);
    };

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

    const handleSubmit = async () => {
        try {
            let endpoint, data;
            if (currentTab === 0) {
                endpoint = '/ban_sao_sach';
                data = formData;
            } else if (currentTab === 1) {
                endpoint = '/bien_muc_tac_gia';
                data = formData;
            } else {
                endpoint = '/bien_muc_tai_lieu_dinh_kem';
                data = formData;
            }

            if (editMode) {
                await axiosClient.put(`${endpoint}/${selectedItem[currentTab === 0 ? 'ma_ban_sao' : currentTab === 1 ? 'ma_tac_gia' : 'ma_tai_lieu']}`, data);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Cập nhật thành công!', life: 3000 });
            } else {
                await axiosClient.post(endpoint, data);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Thêm mới thành công!', life: 3000 });
            }
            hideDialog();
            if (currentTab === 0) fetchBanSaoSach();
            else if (currentTab === 1) fetchBienMucTacGia();
            else fetchBienMucTaiLieu();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi lưu dữ liệu!', life: 3000 });
        }
    };

    const confirmDelete = (item) => {
        if (window.confirm(`Bạn chắc chắn muốn xóa?`)) {
            handleDelete(item);
        }
    };

    const handleDelete = async (item) => {
        try {
            let endpoint;
            if (currentTab === 0) endpoint = `/ban_sao_sach/${item.ma_ban_sao}`;
            else if (currentTab === 1) endpoint = `/bien_muc_tac_gia/${item.ma_tac_gia}`;
            else endpoint = `/bien_muc_tai_lieu_dinh_kem/${item.ma_tai_lieu}`;

            await axiosClient.delete(endpoint);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Xóa thành công!', life: 3000 });
            if (currentTab === 0) fetchBanSaoSach();
            else if (currentTab === 1) fetchBienMucTacGia();
            else fetchBienMucTaiLieu();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xóa!', life: 3000 });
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

    const header = (title) => (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">{title}</h4>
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
                    <TabView activeIndex={currentTab} onTabChange={(e) => setCurrentTab(e.index)}>
                        <TabPanel header="Bản Sao Sách">
                            <DataTable value={banSaoSach} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} dataKey="ma_ban_sao" globalFilter={globalFilter} header={header('Quản lý Bản Sao Sách')} emptyMessage="Không tìm thấy bản sao sách nào.">
                                <Column field="ma_ban_sao" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                                <Column field="ma_sach" header="Mã Sách" sortable style={{ minWidth: '10rem' }}></Column>
                                <Column field="ma_vach" header="Mã Vạch" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="rfid" header="RFID" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="tinh_trang" header="Tình Trạng" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="vi_tri" header="Vị Trí" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="ngay_mua" header="Ngày Mua" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="gia_mua" header="Giá Mua" sortable style={{ minWidth: '10rem' }}></Column>
                                <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                            </DataTable>
                        </TabPanel>
                        <TabPanel header="Biên Mục Tác Giả">
                            <DataTable
                                value={bienMucTacGia}
                                paginator
                                rows={10}
                                rowsPerPageOptions={[5, 10, 25]}
                                dataKey="ma_tac_gia"
                                globalFilter={globalFilter}
                                header={header('Quản lý Biên Mục Tác Giả')}
                                emptyMessage="Không tìm thấy biên mục tác giả nào."
                            >
                                <Column field="ma_tac_gia" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                                <Column field="ma_bien_muc" header="Mã Biên Mục" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="ten_tac_gia" header="Tên Tác Giả" sortable style={{ minWidth: '16rem' }}></Column>
                                <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                            </DataTable>
                        </TabPanel>
                        <TabPanel header="Biên Mục Tài Liệu Đính Kèm">
                            <DataTable
                                value={bienMucTaiLieu}
                                paginator
                                rows={10}
                                rowsPerPageOptions={[5, 10, 25]}
                                dataKey="ma_tai_lieu"
                                globalFilter={globalFilter}
                                header={header('Quản lý Biên Mục Tài Liệu Đính Kèm')}
                                emptyMessage="Không tìm thấy biên mục tài liệu nào."
                            >
                                <Column field="ma_tai_lieu" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                                <Column field="ma_bien_muc" header="Mã Biên Mục" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="ten_file" header="Tên File" sortable style={{ minWidth: '16rem' }}></Column>
                                <Column field="duong_dan" header="Đường Dẫn" sortable style={{ minWidth: '16rem' }}></Column>
                                <Column field="loai_file" header="Loại File" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column field="ngay_tao" header="Ngày Tạo" sortable style={{ minWidth: '12rem' }}></Column>
                                <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                            </DataTable>
                        </TabPanel>
                    </TabView>

                    {/* View Dialog */}
                    <Dialog visible={viewDialog} style={{ width: '450px' }} header="Chi Tiết" modal className="p-fluid" footer={<Button label="Đóng" icon="pi pi-times" outlined onClick={hideDialog} />} onHide={hideDialog}>
                        {selectedItem && (
                            <div>
                                {Object.keys(selectedItem).map((key) => (
                                    <div key={key} className="field">
                                        <label className="font-bold">{key}:</label>
                                        <p>{selectedItem[key]}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Dialog>

                    {/* Edit/Add Dialog */}
                    <Dialog visible={editDialog} style={{ width: '600px' }} header={editMode ? 'Chỉnh sửa' : 'Thêm mới'} modal className="p-fluid" onHide={hideDialog}>
                        <div className="formgrid grid">
                            {currentTab === 0 && (
                                <>
                                    <div className="field col-6">
                                        <label htmlFor="ma_sach">Mã Sách</label>
                                        <InputText id="ma_sach" value={formData.ma_sach || ''} onChange={(e) => onInputChange(e, 'ma_sach')} required />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="ma_vach">Mã Vạch</label>
                                        <InputText id="ma_vach" value={formData.ma_vach || ''} onChange={(e) => onInputChange(e, 'ma_vach')} />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="rfid">RFID</label>
                                        <InputText id="rfid" value={formData.rfid || ''} onChange={(e) => onInputChange(e, 'rfid')} />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="tinh_trang">Tình Trạng</label>
                                        <Dropdown id="tinh_trang" value={formData.tinh_trang || ''} options={tinhTrangOptions} onChange={(e) => onInputChange(e, 'tinh_trang')} placeholder="Chọn tình trạng" />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="vi_tri">Vị Trí</label>
                                        <InputText id="vi_tri" value={formData.vi_tri || ''} onChange={(e) => onInputChange(e, 'vi_tri')} />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="ngay_mua">Ngày Mua</label>
                                        <Calendar id="ngay_mua" value={formData.ngay_mua ? new Date(formData.ngay_mua) : null} onChange={(e) => onInputChange(e, 'ngay_mua')} dateFormat="yy-mm-dd" />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="gia_mua">Giá Mua</label>
                                        <InputNumber id="gia_mua" value={formData.gia_mua || null} onValueChange={(e) => onInputChange(e, 'gia_mua')} mode="decimal" />
                                    </div>
                                </>
                            )}
                            {currentTab === 1 && (
                                <>
                                    <div className="field col-6">
                                        <label htmlFor="ma_bien_muc">Mã Biên Mục</label>
                                        <InputText id="ma_bien_muc" value={formData.ma_bien_muc || ''} onChange={(e) => onInputChange(e, 'ma_bien_muc')} required />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="ten_tac_gia">Tên Tác Giả</label>
                                        <InputText id="ten_tac_gia" value={formData.ten_tac_gia || ''} onChange={(e) => onInputChange(e, 'ten_tac_gia')} required />
                                    </div>
                                </>
                            )}
                            {currentTab === 2 && (
                                <>
                                    <div className="field col-6">
                                        <label htmlFor="ma_bien_muc">Mã Biên Mục</label>
                                        <InputText id="ma_bien_muc" value={formData.ma_bien_muc || ''} onChange={(e) => onInputChange(e, 'ma_bien_muc')} required />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="ten_file">Tên File</label>
                                        <InputText id="ten_file" value={formData.ten_file || ''} onChange={(e) => onInputChange(e, 'ten_file')} required />
                                    </div>
                                    <div className="field col-12">
                                        <label htmlFor="duong_dan">Đường Dẫn</label>
                                        <InputText id="duong_dan" value={formData.duong_dan || ''} onChange={(e) => onInputChange(e, 'duong_dan')} />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="loai_file">Loại File</label>
                                        <Dropdown id="loai_file" value={formData.loai_file || ''} options={loaiFileOptions} onChange={(e) => onInputChange(e, 'loai_file')} placeholder="Chọn loại file" />
                                    </div>
                                    <div className="field col-6">
                                        <label htmlFor="ngay_tao">Ngày Tạo</label>
                                        <Calendar id="ngay_tao" value={formData.ngay_tao ? new Date(formData.ngay_tao) : null} onChange={(e) => onInputChange(e, 'ngay_tao')} dateFormat="yy-mm-dd" />
                                    </div>
                                </>
                            )}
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

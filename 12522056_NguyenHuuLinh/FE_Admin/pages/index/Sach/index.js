'use client';
import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../../utils/axiosClient';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';

export default function QuanLySach() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [globalFilter, setGlobalFilter] = useState(null);
    const [selectedBook, setSelectedBook] = useState(null);
    const [bookDialog, setBookDialog] = useState(false);
    const toast = useRef(null);

    // Load danh sách sách
    const fetchBooks = async () => {
        try {
            const res = await axiosClient.get('/sach/full');
            console.log('Dữ liệu sách:', res.data);
            setBooks(res.data);
        } catch (err) {
            console.error('Lỗi tải dữ liệu:', err);
            setError('Không thể tải danh sách sách.');
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh sách sách.', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    // Xóa sách
    const confirmDeleteBook = (book) => {
        setSelectedBook(book);
        if (window.confirm(`Bạn chắc chắn muốn xoá sách ${book.tieu_de}?`)) {
            handleDelete(book.ma_sach);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axiosClient.delete(`/sach/${id}`);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xoá sách thành công!', life: 3000 });
            fetchBooks();
        } catch (err) {
            console.error(err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Lỗi khi xoá sách!', life: 3000 });
        }
    };

    // Khi chọn chi tiết
    const viewBook = async (book) => {
        try {
            const res = await axiosClient.get(`/sach/${book.ma_sach}`);
            console.log('Chi tiết sách:', res.data);
            setSelectedBook(res.data.data);
            setBookDialog(true);
        } catch (err) {
            console.error('Lỗi tải chi tiết sách:', err);
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải chi tiết sách.', life: 3000 });
        }
    };

    const hideDialog = () => {
        setBookDialog(false);
        setSelectedBook(null);
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Quản lý Sách</h4>
            <span className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm kiếm..." />
            </span>
        </div>
    );

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-eye" rounded outlined className="mr-2" onClick={() => viewBook(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteBook(rowData)} />
            </React.Fragment>
        );
    };

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    const bookDialogFooter = (
        <React.Fragment>
            <Button label="Đóng" icon="pi pi-times" outlined onClick={hideDialog} />
        </React.Fragment>
    );

    return (
        <div className="grid">
            <Toast ref={toast} />
            <div className="col-12">
                <div className="card">
                    <DataTable value={books} paginator rows={10} rowsPerPageOptions={[5, 10, 25]} dataKey="ma_sach" globalFilter={globalFilter} header={header} emptyMessage="Không tìm thấy sách nào.">
                        <Column field="ma_sach" header="Mã" sortable style={{ minWidth: '8rem' }}></Column>
                        <Column field="tieu_de" header="Tiêu đề" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="tac_gia" header="Tác giả" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="ISBN" header="ISBN" sortable style={{ minWidth: '12rem' }}></Column>
                        <Column field="ten_the_loai" header="Thể loại" sortable style={{ minWidth: '12rem' }}></Column>
                        <Column field="ten_nxb" header="Nhà xuất bản" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column field="so_luong" header="Số lượng" sortable style={{ minWidth: '10rem' }}></Column>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                    </DataTable>

                    <Dialog visible={bookDialog} style={{ width: '800px' }} header="Chi Tiết Sách" modal className="p-fluid" footer={bookDialogFooter} onHide={hideDialog}>
                        {selectedBook && (
                            <div className="grid">
                                {/* Thông tin cơ bản */}
                                <div className="col-12">
                                    <Card title="Thông tin cơ bản" className="mb-3">
                                        <div className="grid">
                                            <div className="col-6">
                                                <div className="field">
                                                    <label className="font-bold">Mã sách:</label>
                                                    <p className="text-primary font-semibold">{selectedBook.ma_sach}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Mã biên mục:</label>
                                                    <p>{selectedBook.ma_bien_muc}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Tiêu đề:</label>
                                                    <p className="font-semibold">{selectedBook.tieu_de}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Tác giả:</label>
                                                    <p>{selectedBook.tac_gia}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">ISBN:</label>
                                                    <p>{selectedBook.ISBN}</p>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="field">
                                                    <label className="font-bold">Số trang:</label>
                                                    <p>{selectedBook.so_trang}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Số lượng:</label>
                                                    <p>{selectedBook.so_luong}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Số lượng còn:</label>
                                                    <p>{selectedBook.so_luong_con}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Năm xuất bản:</label>
                                                    <p>{selectedBook.nam_xuat_ban}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Giá trị:</label>
                                                    <p className="text-green-600 font-semibold">{selectedBook.gia_tri} VND</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="field">
                                            <label className="font-bold">Mô tả:</label>
                                            <p className="text-justify">{selectedBook.mo_ta}</p>
                                        </div>
                                    </Card>
                                </div>

                                {/* Thông tin phân loại */}
                                <div className="col-12">
                                    <Card title="Thông tin phân loại" className="mb-3">
                                        <div className="grid">
                                            <div className="col-6">
                                                <div className="field">
                                                    <label className="font-bold">Thể loại:</label>
                                                    <p>{selectedBook.ten_the_loai}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Ngôn ngữ:</label>
                                                    <p>{selectedBook.ten_ngon_ngu}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Nhà xuất bản:</label>
                                                    <p>{selectedBook.ten_nxb || 'Chưa cập nhật'}</p>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="field">
                                                    <label className="font-bold">Nhà cung cấp:</label>
                                                    <p>{selectedBook.ten_ncc}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Khu vực:</label>
                                                    <p>{selectedBook.ten_khu_vuc}</p>
                                                </div>
                                                <div className="field">
                                                    <label className="font-bold">Trạng thái:</label>
                                                    <p className={selectedBook.trang_thai === 'Hoạt động' ? 'text-green-600' : 'text-red-600'}>
                                                        {selectedBook.trang_thai}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid">
                                            <div className="col-6">
                                                <div className="field">
                                                    <label className="font-bold">Nổi bật:</label>
                                                    <p>{selectedBook.noi_bat ? 'Có' : 'Không'}</p>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="field">
                                                    <label className="font-bold">Ngày nhập:</label>
                                                    <p>{new Date(selectedBook.ngay_nhap).toLocaleDateString('vi-VN')}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </div>

                                {/* Hình ảnh và file */}
                                {(selectedBook.hinh_bia || selectedBook.file_pdf) && (
                                    <div className="col-12">
                                        <Card title="Hình ảnh và tài liệu" className="mb-3">
                                            <div className="grid">
                                                {selectedBook.hinh_bia && (
                                                    <div className="col-6">
                                                        <div className="field">
                                                            <label className="font-bold">Hình bìa:</label>
                                                            <div className="mt-2">
                                                                <img src={selectedBook.hinh_bia} alt="Hình bìa" style={{ maxWidth: '200px', maxHeight: '300px', border: '1px solid #ddd', borderRadius: '4px' }} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                                {selectedBook.file_pdf && (
                                                    <div className="col-6">
                                                        <div className="field">
                                                            <label className="font-bold">File PDF:</label>
                                                            <div className="mt-2">
                                                                <Button label="Xem PDF" icon="pi pi-file-pdf" onClick={() => window.open(selectedBook.file_pdf, '_blank')} className="p-button-outlined" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </Card>
                                    </div>
                                )}

                                {/* Thông tin phụ */}
                                {selectedBook.thong_tin_phu && (
                                    <div className="col-12">
                                        <Card title="Thông tin phụ" className="mb-3">
                                            <div className="grid">
                                                <div className="col-6">
                                                    <div className="field">
                                                        <label className="font-bold">Nhan đề phụ:</label>
                                                        <p>{selectedBook.thong_tin_phu.nhan_de_phu}</p>
                                                    </div>
                                                    <div className="field">
                                                        <label className="font-bold">Số Cutter tác giả:</label>
                                                        <p>{selectedBook.thong_tin_phu.so_cutter_tac_gia}</p>
                                                    </div>
                                                    <div className="field">
                                                        <label className="font-bold">Phân loại tài liệu:</label>
                                                        <p>{selectedBook.thong_tin_phu.phan_loai_tai_lieu}</p>
                                                    </div>
                                                </div>
                                                <div className="col-6">
                                                    <div className="field">
                                                        <label className="font-bold">Lần tái bản:</label>
                                                        <p>{selectedBook.thong_tin_phu.lan_tai_ban}</p>
                                                    </div>
                                                    <div className="field">
                                                        <label className="font-bold">Tài liệu kèm theo:</label>
                                                        <p>{selectedBook.thong_tin_phu.tai_lieu_kem_theo}</p>
                                                    </div>
                                                    <div className="field">
                                                        <label className="font-bold">Chủ đề:</label>
                                                        <p>{selectedBook.thong_tin_phu.chu_de}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="grid">
                                                <div className="col-6">
                                                    <div className="field">
                                                        <label className="font-bold">Số chứng từ:</label>
                                                        <p>{selectedBook.thong_tin_phu.so_chung_tu}</p>
                                                    </div>
                                                </div>
                                                {selectedBook.thong_tin_phu.anh_chung_tu && (
                                                    <div className="col-6">
                                                        <div className="field">
                                                            <label className="font-bold">Ảnh chứng từ:</label>
                                                            <div className="mt-2">
                                                                <img src={selectedBook.thong_tin_phu.anh_chung_tu} alt="Ảnh chứng từ" style={{ maxWidth: '150px', maxHeight: '150px', border: '1px solid #ddd', borderRadius: '4px' }} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </Card>
                                    </div>
                                )}

                                {/* Bản sao */}
                                {selectedBook.ban_sao && selectedBook.ban_sao.length > 0 && (
                                    <div className="col-12">
                                        <Card title="Bản sao" className="mb-3">
                                            {selectedBook.ban_sao.map((banSao, index) => (
                                                <div key={index} className="mb-3 p-3 border-1 border-round border-200">
                                                    <div className="grid">
                                                        <div className="col-6">
                                                            <div className="field">
                                                                <label className="font-bold">Tên file:</label>
                                                                <p>{banSao.ten_file}</p>
                                                            </div>
                                                            <div className="field">
                                                                <label className="font-bold">Loại file:</label>
                                                                <p>{banSao.loai_file}</p>
                                                            </div>
                                                        </div>
                                                        <div className="col-6">
                                                            <div className="field">
                                                                <label className="font-bold">Ngày tạo:</label>
                                                                <p>{new Date(banSao.ngay_tao).toLocaleDateString('vi-VN')}</p>
                                                            </div>
                                                            <div className="field">
                                                                <label className="font-bold">Đường dẫn:</label>
                                                                <Button label="Xem file" icon="pi pi-external-link" onClick={() => window.open(banSao.duong_dan, '_blank')} className="p-button-outlined p-button-sm" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </Card>
                                    </div>
                                )}

                                {/* Lịch sử bản sao */}
                                {selectedBook.lich_su && selectedBook.lich_su.length > 0 && (
                                    <div className="col-12">
                                        <Card title="Lịch sử bản sao" className="mb-3">
                                            {selectedBook.lich_su.map((lichSu, index) => (
                                                <div key={index} className="mb-3 p-3 border-1 border-round border-200">
                                                    <div className="grid">
                                                        <div className="col-6">
                                                            <div className="field">
                                                                <label className="font-bold">Mã bản sao:</label>
                                                                <p>{lichSu.ma_ban_sao}</p>
                                                            </div>
                                                            <div className="field">
                                                                <label className="font-bold">Mã vạch:</label>
                                                                <p>{lichSu.ma_vach}</p>
                                                            </div>
                                                            <div className="field">
                                                                <label className="font-bold">Vị trí:</label>
                                                                <p>{lichSu.vi_tri}</p>
                                                            </div>
                                                        </div>
                                                        <div className="col-6">
                                                            <div className="field">
                                                                <label className="font-bold">Tình trạng:</label>
                                                                <p className={lichSu.tinh_trang === 'còn' ? 'text-green-600' : 'text-red-600'}>
                                                                    {lichSu.tinh_trang}
                                                                </p>
                                                            </div>
                                                            <div className="field">
                                                                <label className="font-bold">Giá mua:</label>
                                                                <p className="text-green-600 font-semibold">{lichSu.gia_mua} VND</p>
                                                            </div>
                                                            <div className="field">
                                                                <label className="font-bold">Ngày mua:</label>
                                                                <p>{new Date(lichSu.ngay_mua).toLocaleDateString('vi-VN')}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </Card>
                                    </div>
                                )}

                                {/* File đính kèm */}
                                {selectedBook.file_dinh_kem && selectedBook.file_dinh_kem.length > 0 && (
                                    <div className="col-12">
                                        <Card title="File đính kèm">
                                            {selectedBook.file_dinh_kem.map((file, index) => (
                                                <div key={index} className="mb-3 p-3 border-1 border-round border-200">
                                                    <div className="grid">
                                                        <div className="col-6">
                                                            <div className="field">
                                                                <label className="font-bold">Tên file:</label>
                                                                <p>{file.ten_file}</p>
                                                            </div>
                                                        </div>
                                                        <div className="col-6">
                                                            <div className="field">
                                                                <label className="font-bold">Đường dẫn:</label>
                                                                <Button label="Xem file" icon="pi pi-external-link" onClick={() => window.open(file.duong_dan, '_blank')} className="p-button-outlined p-button-sm" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </Card>
                                    </div>
                                )}
                            </div>
                        )}
                    </Dialog>
                </div>
            </div>
        </div>
    );
}

'use client';
import React, { useState } from 'react';
import axiosClient from '../../../utils/axiosClient';
import * as XLSX from 'xlsx';
import { styles } from './styles';

export default function ImportExcel() {
    const [excelData, setExcelData] = useState([]);
    const [uploading, setUploading] = useState(false);

    const handleDownloadTemplate = () => {
        const templateData = [
            {
                'Tiêu đề': 'Lập trình C',
                'Tóm tắt': 'Sách hướng dẫn lập trình C cơ bản',
                ISBN: '978-604-123-456-7',
                'Năm xuất bản': 2024,
                'Nhà xuất bản': 'NXB Giáo dục',
                'Số trang': 300,
                'Ngôn ngữ': 'Tiếng Việt',
                'Định danh': 'DD001',
                'Mã danh mục': 'DM001',
                'Nổi bật': 'Có',
                'Tác giả': 'Nguyễn Văn A, Trần Thị B',
                'Nhân đề phụ': 'Phần mềm máy tính',
                'Số Cutter tác giả': 'J25',
                'Phân loại tài liệu': '005.133',
                'Lần tái bản': 1,
                'Khổ sách (cm)': '19x27',
                'Tài liệu kèm theo': '1 đĩa CD',
                'Chủ đề': 'Lập trình',
                'Số chứng từ': 'CT001'
            }
        ];
        const ws = XLSX.utils.json_to_sheet(templateData);

        // Set column widths for better readability
        ws['!cols'] = [
            { wch: 30 }, // Tiêu đề
            { wch: 50 }, // Tóm tắt
            { wch: 20 }, // ISBN
            { wch: 15 }, // Năm xuất bản
            { wch: 25 }, // Nhà xuất bản
            { wch: 10 }, // Số trang
            { wch: 15 }, // Ngôn ngữ
            { wch: 15 }, // Định danh
            { wch: 15 }, // Mã danh mục
            { wch: 10 }, // Nổi bật
            { wch: 30 }, // Tác giả
            { wch: 25 }, // Nhân đề phụ
            { wch: 20 }, // Số Cutter tác giả
            { wch: 20 }, // Phân loại tài liệu
            { wch: 15 }, // Lần tái bản
            { wch: 15 }, // Khổ sách (cm)
            { wch: 25 }, // Tài liệu kèm theo
            { wch: 20 }, // Chủ đề
            { wch: 15 } // Số chứng từ
        ];

        // Add header styling (light blue background)
        const range = XLSX.utils.decode_range(ws['!ref']);
        for (let C = range.s.c; C <= range.e.c; ++C) {
            const address = XLSX.utils.encode_cell({ r: 0, c: C });
            if (!ws[address]) continue;
            ws[address].s = {
                fill: { fgColor: { rgb: 'FFD3D3D3' } }, // Light gray background
                font: { bold: true },
                alignment: { horizontal: 'center', vertical: 'center' }
            };
        }

        // Add example row styling (light yellow background)
        for (let C = range.s.c; C <= range.e.c; ++C) {
            const address = XLSX.utils.encode_cell({ r: 1, c: C });
            if (!ws[address]) continue;
            ws[address].s = {
                fill: { fgColor: { rgb: 'FFFFFF99' } }, // Light yellow background
                alignment: { vertical: 'center', wrapText: true }
            };
        }

        // Set row heights
        ws['!rows'] = [
            { hpt: 25 }, // Header row
            { hpt: 40 } // Data row
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'MauBienMuc');
        XLSX.writeFile(wb, 'bien_muc_mau.xlsx');
    };

    const handleExcelFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
            const data = new Uint8Array(evt.target.result);
            const wb = XLSX.read(data, { type: 'array' });
            const ws = wb.Sheets[wb.SheetNames[0]];
            const json = XLSX.utils.sheet_to_json(ws);
            setExcelData(json);
            alert('📘 Đã đọc ' + json.length + ' dòng dữ liệu');
        };
        reader.readAsArrayBuffer(file);
    };

    const handleUpload = async () => {
        if (excelData.length === 0) return alert('⚠️ Chưa có dữ liệu');

        // Transform data to match API format
        const transformedData = excelData.map((row) => {
            const tacGiaArray = row['Tác giả']
                ? row['Tác giả']
                      .split(',')
                      .map((name) => name.trim())
                      .filter((name) => name)
                : [];

            const thongTinPhu = {
                nhan_de_phu: row['Nhân đề phụ'] || '',
                so_cutter_tac_gia: row['Số Cutter tác giả'] || '',
                phan_loai_tai_lieu: row['Phân loại tài liệu'] || '',
                lan_tai_ban: row['Lần tái bản'] || 1,
                kho_sach_cm: row['Khổ sách (cm)'] || '',
                tai_lieu_kem_theo: row['Tài liệu kèm theo'] || '',
                chu_de: row['Chủ đề'] || '',
                so_chung_tu: row['Số chứng từ'] || ''
            };

            return {
                tieu_de: row['Tiêu đề'] || '',
                tom_tat: row['Tóm tắt'] || '',
                isbn: row['ISBN'] || '',
                nam_xuat_ban: row['Năm xuất bản'] || '',
                nha_xuat_ban: row['Nhà xuất bản'] || '',
                so_trang: row['Số trang'] || '',
                ngon_ngu: row['Ngôn ngữ'] || '',
                dinh_danh: row['Định danh'] || '',
                ma_danh_muc: row['Mã danh mục'] || '',
                noi_bat: row['Nổi bật'] === 'Có' ? '1' : '0',
                tac_gia: JSON.stringify(tacGiaArray),
                thong_tin_phu: JSON.stringify(thongTinPhu)
            };
        });

        setUploading(true);
        try {
            await axiosClient.post('/bienmuc', { data: transformedData });
            alert('✅ Import thành công');
            setExcelData([]);
        } catch (error) {
            console.error('Lỗi khi import:', error);
            alert('❌ Lỗi khi import!');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={styles.page}>
            {uploading && (
                <div style={styles.modal}>
                    <div style={styles.modalContent}>
                        <div style={styles.spinner}></div>
                        <h3>Đang import dữ liệu...</h3>
                        <p>Vui lòng chờ trong giây lát</p>
                    </div>
                </div>
            )}
            <div style={styles.container}>
                <h2 style={styles.header}>📑 Import Biên Mục Từ Excel</h2>
                <div style={styles.importBox}>
                    <ol>
                        <li>
                            Bước 1: Nhấn nút <b>Tải mẫu Excel</b> để tải file mẫu có sẵn cột.
                        </li>
                        <li>Bước 2: Điền dữ liệu biên mục theo mẫu.</li>
                        <li>Bước 3: Chọn file Excel để tải lên.</li>
                        <li>Bước 4: Xác nhận import dữ liệu.</li>
                    </ol>
                    <button style={styles.btnPrimary} onClick={handleDownloadTemplate}>
                        ⬇️ Tải mẫu Excel
                    </button>
                    <input type="file" accept=".xlsx,.xls" style={{ marginTop: 15 }} onChange={handleExcelFile} />
                    {excelData.length > 0 && (
                        <>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        {Object.keys(excelData[0]).map((k) => (
                                            <th key={k} style={styles.thtd}>
                                                {k}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {excelData.slice(0, 5).map((row, i) => (
                                        <tr key={i}>
                                            {Object.values(row).map((v, j) => (
                                                <td key={j} style={styles.thtd}>
                                                    {String(v)}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <button style={{ ...styles.btnPrimary, marginTop: 15 }} onClick={handleUpload} disabled={uploading}>
                                {uploading ? '⏳ Đang import...' : '🚀 Xác nhận Import'}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

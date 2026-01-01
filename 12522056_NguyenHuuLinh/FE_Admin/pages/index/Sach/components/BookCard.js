import React from 'react';

const BookCard = ({ book, onEdit, onDelete, viewMode }) => {
    if (viewMode === 'list') {
        return (
            <div style={styles.bookCardList}>
                <div style={styles.bookListContent}>
                    <div style={styles.bookListHeader}>
                        <span style={styles.bookIdList}>#{book.ma_sach}</span>
                        <h3 style={styles.bookTitleList}>{book.tieu_de}</h3>
                        {book.tac_gia && <p style={styles.bookAuthorList}>by {book.tac_gia}</p>}
                    </div>

                    <div style={styles.bookListDetails}>
                        <div style={styles.detailItemList}>
                            <span style={styles.detailLabelList}>Số lượng:</span>
                            <span style={styles.detailValueList}>{book.so_luong || '—'}</span>
                        </div>
                        <div style={styles.detailItemList}>
                            <span style={styles.detailLabelList}>Số trang:</span>
                            <span style={styles.detailValueList}>{book.so_trang || '—'}</span>
                        </div>
                        <div style={styles.detailItemList}>
                            <span style={styles.detailLabelList}>Thể loại:</span>
                            <span style={styles.detailValueList}>{book.ten_the_loai || book.ma_the_loai || '—'}</span>
                        </div>
                        <div style={styles.detailItemList}>
                            <span style={styles.detailLabelList}>Nhà cung cấp:</span>
                            <span style={styles.detailValueList}>{book.ten_ncc || book.ma_ncc || '—'}</span>
                        </div>
                        {book.ISBN && (
                            <div style={styles.detailItemList}>
                                <span style={styles.detailLabelList}>ISBN:</span>
                                <span style={styles.detailValueList}>{book.ISBN}</span>
                            </div>
                        )}
                    </div>
                </div>

                <div style={styles.bookListActions}>
                    <button onClick={() => onEdit(book)} style={styles.editButtonList}>
                        ✏️ Sửa
                    </button>
                    <button onClick={() => onDelete(book.ma_sach)} style={styles.deleteButtonList}>
                        🗑️ Xóa
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.bookCard}>
            <div style={styles.bookHeader}>
                <span style={styles.bookId}>#{book.ma_sach}</span>
            </div>

            <h3 style={styles.bookTitle}>{book.tieu_de}</h3>

            {book.tac_gia && <p style={styles.bookAuthor}>by {book.tac_gia}</p>}

            <div style={styles.bookDetails}>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Số lượng</span>
                    <span style={styles.detailValue}>{book.so_luong || '—'}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Số trang</span>
                    <span style={styles.detailValue}>{book.so_trang || '—'}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Thể loại</span>
                    <span style={styles.detailValue}>{book.ten_the_loai || book.ma_the_loai || '—'}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Nhà cung cấp</span>
                    <span style={styles.detailValue}>{book.ten_ncc || book.ma_ncc || '—'}</span>
                </div>
            </div>

            {book.ISBN && (
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>ISBN</span>
                    <span style={styles.detailValue}>{book.ISBN}</span>
                </div>
            )}

            <div style={styles.bookActions}>
                <button onClick={() => onEdit(book)} style={styles.editButton}>
                    ✏️ Sửa
                </button>
                <button onClick={() => onDelete(book.ma_sach)} style={styles.deleteButton}>
                    🗑️ Xóa
                </button>
            </div>
        </div>
    );
};

const styles = {
    bookCard: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        border: '1px solid #f1f5f9',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden'
    },
    bookCardHover: {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
    },
    bookCardList: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        border: '1px solid #f1f5f9',
        transition: 'all 0.2s ease',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px'
    },
    bookListContent: {
        flex: 1,
        display: 'flex',
        gap: '24px',
        alignItems: 'center'
    },
    bookListHeader: {
        flex: '0 0 300px'
    },
    bookIdList: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        color: 'white',
        padding: '4px 10px',
        borderRadius: '16px',
        fontSize: '11px',
        fontWeight: '600',
        display: 'inline-block',
        marginBottom: '8px',
        boxShadow: '0 2px 6px rgba(59, 130, 246, 0.3)'
    },
    bookTitleList: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#1e293b',
        margin: '0 0 4px 0',
        lineHeight: '1.3'
    },
    bookAuthorList: {
        fontSize: '13px',
        color: '#64748b',
        margin: '0',
        fontStyle: 'italic',
        fontWeight: '400'
    },
    bookListDetails: {
        display: 'flex',
        gap: '20px',
        flex: 1,
        flexWrap: 'wrap'
    },
    detailItemList: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
    },
    detailLabelList: {
        fontSize: '12px',
        color: '#64748b',
        fontWeight: '500'
    },
    detailValueList: {
        fontSize: '13px',
        color: '#334155',
        fontWeight: '600'
    },
    bookListActions: {
        display: 'flex',
        gap: '8px',
        flexShrink: 0
    },
    editButtonList: {
        padding: '8px 14px',
        borderRadius: '8px',
        border: 'none',
        fontSize: '13px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        color: 'white',
        boxShadow: '0 2px 6px rgba(245, 158, 11, 0.3)'
    },
    deleteButtonList: {
        padding: '8px 14px',
        borderRadius: '8px',
        border: 'none',
        fontSize: '13px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        color: 'white',
        boxShadow: '0 2px 6px rgba(239, 68, 68, 0.3)'
    },
    bookHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '16px'
    },
    bookId: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        color: 'white',
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
    },
    bookTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '8px',
        lineHeight: '1.4',
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
    },
    bookAuthor: {
        fontSize: '14px',
        color: '#64748b',
        marginBottom: '16px',
        fontStyle: 'italic',
        fontWeight: '400'
    },
    bookDetails: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
        marginBottom: '16px'
    },
    detailItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        padding: '8px 12px',
        backgroundColor: '#f8fafc',
        borderRadius: '8px',
        border: '1px solid #e2e8f0'
    },
    detailLabel: {
        fontSize: '10px',
        color: '#94a3b8',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.8px'
    },
    detailValue: {
        fontSize: '14px',
        color: '#334155',
        fontWeight: '600'
    },
    bookActions: {
        display: 'flex',
        gap: '10px',
        marginTop: '20px'
    },
    editButton: {
        flex: 1,
        padding: '10px 16px',
        borderRadius: '10px',
        border: 'none',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        color: 'white',
        boxShadow: '0 2px 8px rgba(245, 158, 11, 0.3)',
        position: 'relative',
        overflow: 'hidden'
    },
    deleteButton: {
        flex: 1,
        padding: '10px 16px',
        borderRadius: '10px',
        border: 'none',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        color: 'white',
        boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
        position: 'relative',
        overflow: 'hidden'
    }
};

export default BookCard;

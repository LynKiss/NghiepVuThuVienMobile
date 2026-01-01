export const styles = {
    page: {
        padding: '24px',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh',
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    },
    header: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#2c3e50',
        marginBottom: '32px',
        borderBottom: '4px solid #3498db',
        paddingBottom: '16px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    filterContainer: {
        display: 'flex',
        gap: '16px',
        marginBottom: '24px',
        flexWrap: 'wrap',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e9ecef'
    },
    searchInput: {
        padding: '12px 16px',
        border: '2px solid #ced4da',
        borderRadius: '8px',
        minWidth: '300px',
        fontSize: '16px',
        transition: 'border-color 0.3s ease',
        '&:focus': {
            outline: 'none',
            borderColor: '#3498db'
        }
    },
    selectInput: {
        padding: '12px 16px',
        border: '2px solid #ced4da',
        borderRadius: '8px',
        minWidth: '180px',
        fontSize: '16px',
        transition: 'border-color 0.3s ease',
        '&:focus': {
            outline: 'none',
            borderColor: '#3498db'
        }
    },
    btnFilter: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff',
        padding: '12px 24px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '600',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
        }
    },
    statsContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 16,
        fontSize: 14,
        color: '#666'
    },
    loading: {
        textAlign: 'center',
        padding: 40,
        fontSize: 16,
        color: '#666'
    },
    tableContainer: {
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
        overflow: 'hidden',
        border: '1px solid #e9ecef'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse'
    },
    th: {
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        textAlign: 'left',
        padding: '16px 20px',
        fontWeight: '700',
        color: '#495057',
        borderBottom: '3px solid #dee2e6',
        fontSize: '16px'
    },
    td: {
        padding: '16px 20px',
        borderBottom: '1px solid #dee2e6',
        verticalAlign: 'top',
        fontSize: '14px'
    },
    tr: {
        transition: 'background-color 0.3s ease',
        '&:hover': {
            backgroundColor: '#f1f3f4'
        }
    },
    coverImageSmall: {
        width: 50,
        height: 70,
        objectFit: 'cover',
        borderRadius: 6,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    titleCell: {
        maxWidth: 300
    },
    isbn: {
        fontSize: 12,
        color: '#666',
        marginTop: 2
    },
    author: {
        color: '#666',
        fontSize: 13,
        marginTop: 4
    },
    statusBadge: {
        padding: '4px 8px',
        borderRadius: 12,
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
        display: 'inline-block'
    },
    actionButtons: {
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap'
    },
    btnActive: {
        background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
        color: '#fff',
        padding: '8px 12px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(76, 175, 80, 0.4)'
        }
    },
    btnDetail: {
        background: 'linear-gradient(135deg, #03A9F4 0%, #0288d1 100%)',
        color: '#fff',
        padding: '8px 12px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(3, 169, 244, 0.4)'
        }
    },
    btnDelete: {
        background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)',
        color: '#fff',
        padding: '8px 12px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(244, 67, 54, 0.4)'
        }
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginTop: 20
    },
    pageBtn: {
        padding: '8px 12px',
        border: '1px solid #ddd',
        background: '#fff',
        color: '#333',
        borderRadius: 6,
        cursor: 'pointer',
        fontSize: 14,
        '&:disabled': {
            opacity: 0.5,
            cursor: 'not-allowed'
        }
    },
    pageBtnActive: {
        background: '#2196F3',
        color: '#fff',
        borderColor: '#2196F3'
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
    },
    modal: {
        background: '#fff',
        borderRadius: 12,
        padding: 24,
        width: 400,
        maxWidth: '90vw',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        maxHeight: '90vh',
        overflow: 'auto'
    },
    detailGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 16,
        marginBottom: 20
    },
    detailItem: {
        marginBottom: 12
    },
    detailCover: {
        width: 100,
        height: 140,
        objectFit: 'cover',
        borderRadius: 8,
        marginTop: 8,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    input: {
        width: '100%',
        padding: 10,
        marginTop: 4,
        marginBottom: 12,
        border: '1px solid #ddd',
        borderRadius: 6,
        fontSize: 14
    },
    modalButtons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 12,
        marginTop: 20
    },
    btnPrimary: {
        background: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: 6,
        padding: '10px 16px',
        cursor: 'pointer',
        fontSize: 14,
        fontWeight: '500'
    },
    btnSecondary: {
        background: '#6c757d',
        color: '#fff',
        border: 'none',
        borderRadius: 6,
        padding: '10px 16px',
        cursor: 'pointer',
        fontSize: 14,
        fontWeight: '500'
    },
    message: {
        marginTop: 12,
        fontSize: 14,
        color: '#333',
        padding: 8,
        background: '#f8f9fa',
        borderRadius: 4
    }
};

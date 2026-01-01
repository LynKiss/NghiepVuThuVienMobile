export const styles = {
    container: {
        padding: '24px',
        backgroundColor: '#f8fafc',
        minHeight: '100vh',
        fontFamily: 'Inter, system-ui, sans-serif'
    },
    header: {
        textAlign: 'center',
        marginBottom: '32px'
    },
    title: {
        fontSize: '32px',
        fontWeight: '700',
        color: '#1e293b',
        margin: '0 0 8px 0',
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    subtitle: {
        fontSize: '16px',
        color: '#64748b',
        margin: '0',
        fontWeight: '400'
    },
    searchContainer: {
        maxWidth: '100%',
        margin: '0 auto 28px auto',
        position: 'relative'
    },
    viewButton: {
        padding: '8px 12px',
        borderRadius: '8px',
        border: 'none',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        fontWeight: '600',
        minWidth: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    addButton: {
        padding: '12px 20px',
        borderRadius: '10px',
        border: 'none',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white',
        boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    },
    cancelButton: {
        padding: '12px 20px',
        borderRadius: '10px',
        border: 'none',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
        color: 'white',
        boxShadow: '0 2px 8px rgba(107, 114, 128, 0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    },
    searchInput: {
        width: '100%',
        padding: '12px 48px 12px 20px',
        borderRadius: '12px',
        border: '2px solid #e2e8f0',
        fontSize: '15px',
        backgroundColor: 'white',
        outline: 'none',
        transition: 'all 0.2s ease',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        fontFamily: 'inherit'
    },
    searchIcon: {
        position: 'absolute',
        right: '16px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: '#94a3b8',
        fontSize: '18px'
    },
    content: {
        display: 'grid',

        gap: '28px',
        maxWidth: '1300px',
        margin: '0 auto'
    },
    booksGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px'
    },
    booksList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '100%'
    },
    emptyState: {
        gridColumn: '1 / -1',
        textAlign: 'center',
        padding: '48px 24px',
        color: '#64748b'
    },
    emptyIcon: {
        fontSize: '56px',
        marginBottom: '20px',
        opacity: '0.6'
    },
    emptyTitle: {
        fontSize: '20px',
        fontWeight: '600',
        marginBottom: '8px',
        color: '#374151'
    },
    emptyText: {
        fontSize: '15px',
        opacity: '0.8'
    },
    loading: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh',
        color: '#64748b',
        fontSize: '18px',
        fontWeight: '500'
    },
    error: {
        backgroundColor: '#fef2f2',
        border: '1px solid #fecaca',
        color: '#dc2626',
        padding: '20px',
        borderRadius: '12px',
        textAlign: 'center',
        margin: '24px auto',
        maxWidth: '600px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '0',
        maxWidth: '600px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        position: 'relative'
    },
    modalHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '24px 28px 16px 28px',
        borderBottom: '1px solid #e2e8f0'
    },
    modalTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1e293b',
        margin: '0',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    },
    closeButton: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#64748b',
        padding: '4px',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px'
    },
    // Responsive
    '@media (max-width: 1024px)': {
        content: {
            gridTemplateColumns: '1fr',
            gap: '24px'
        }
    },
    '@media (max-width: 768px)': {
        container: {
            padding: '20px'
        },
        title: {
            fontSize: '28px'
        },
        booksGrid: {
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px'
        }
    }
};

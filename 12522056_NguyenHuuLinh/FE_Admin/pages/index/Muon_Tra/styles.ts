export const styles = {
    container: {
        padding: '24px',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f8fafc',
        minHeight: '100vh'
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        marginBottom: '32px',
        color: '#1e293b',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    tabs: {
        display: 'flex',
        gap: '16px',
        marginBottom: '32px',
        borderBottom: '2px solid #e2e8f0',
        paddingBottom: '16px',
        justifyContent: 'center'
    },
    tabButton: {
        padding: '12px 24px',
        borderRadius: '12px',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        fontSize: '16px',
        fontWeight: '600',
        position: 'relative',
        overflow: 'hidden'
    },
    tabActive: {
        backgroundColor: '#3b82f6',
        color: 'white',
        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
        transform: 'translateY(-2px)'
    },
    tabInactive: {
        backgroundColor: '#ffffff',
        color: '#64748b',
        border: '2px solid #e2e8f0',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    },
    tabInactiveHover: {
        backgroundColor: '#f1f5f9',
        transform: 'translateY(-1px)',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)'
    },
    tabCount: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        color: 'white',
        padding: '2px 8px',
        borderRadius: '10px',
        fontSize: '12px',
        fontWeight: 'bold',
        marginLeft: '8px'
    },
    tabCountInactive: {
        backgroundColor: '#e2e8f0',
        color: '#64748b'
    },
    tableContainer: {
        backgroundColor: 'white',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        marginBottom: '24px'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse'
    },
    tableHead: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
    },
    tableTh: {
        padding: '16px 20px',
        textAlign: 'left',
        fontWeight: '600',
        fontSize: '14px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
    },
    tableTd: {
        padding: '16px 20px',
        borderBottom: '1px solid #f1f5f9',
        fontSize: '14px'
    },
    tableRowHover: {
        backgroundColor: '#f8fafc',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease'
    },
    statusBadge: {
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        display: 'inline-block'
    },
    statusChoDuyet: {
        backgroundColor: '#fef3c7',
        color: '#d97706',
        border: '1px solid #f59e0b'
    },
    statusDangMuon: {
        backgroundColor: '#dbeafe',
        color: '#2563eb',
        border: '1px solid #3b82f6'
    },
    statusDaTra: {
        backgroundColor: '#d1fae5',
        color: '#059669',
        border: '1px solid #10b981'
    },
    statusQuaHan: {
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        border: '1px solid #ef4444'
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '32px',
        gap: '12px'
    },
    paginationButton: {
        padding: '10px 16px',
        border: '2px solid #e2e8f0',
        backgroundColor: '#ffffff',
        color: '#475569',
        cursor: 'pointer',
        borderRadius: '8px',
        fontWeight: '600',
        transition: 'all 0.2s ease'
    },
    paginationButtonDisabled: {
        backgroundColor: '#f8fafc',
        color: '#cbd5e1',
        cursor: 'not-allowed',
        borderColor: '#f1f5f9'
    },
    paginationText: {
        padding: '10px 16px',
        backgroundColor: '#f8fafc',
        color: '#475569',
        borderRadius: '8px',
        fontWeight: '600',
        border: '2px solid #e2e8f0'
    },
    popupOverlay: {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        zIndex: 50,
        backdropFilter: 'blur(4px)'
    },
    popupContent: {
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '32px',
        width: '100%',
        maxWidth: '700px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        maxHeight: '90vh',
        overflowY: 'auto'
    },
    popupTitle: {
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '24px',
        color: '#1e293b',
        textAlign: 'center',
        borderBottom: '2px solid #e2e8f0',
        paddingBottom: '16px'
    },
    detailContainer: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px 24px',
        marginBottom: '24px'
    },
    detailRow: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
    },
    detailLabel: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
    },
    detailValue: {
        fontSize: '14px',
        fontWeight: '500',
        color: '#1e293b'
    },
    popupActions: {
        marginTop: '32px',
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px'
    },
    closeButton: {
        padding: '12px 24px',
        backgroundColor: '#f1f5f9',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        color: '#475569',
        transition: 'all 0.2s ease'
    },
    closeButtonHover: {
        backgroundColor: '#e2e8f0',
        transform: 'translateY(-1px)'
    },
    approveButton: {
        padding: '12px 24px',
        backgroundColor: '#10b981',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.2s ease',
        boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)'
    },
    approveButtonHover: {
        backgroundColor: '#059669',
        transform: 'translateY(-1px)',
        boxShadow: '0 6px 16px rgba(16, 185, 129, 0.6)'
    },
    rejectButton: {
        padding: '12px 24px',
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.2s ease',
        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.4)'
    },
    rejectButtonHover: {
        backgroundColor: '#dc2626',
        transform: 'translateY(-1px)',
        boxShadow: '0 6px 16px rgba(239, 68, 68, 0.6)'
    },
    confirmButton: {
        padding: '12px 24px',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.2s ease',
        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)'
    },
    confirmButtonHover: {
        backgroundColor: '#2563eb',
        transform: 'translateY(-1px)',
        boxShadow: '0 6px 16px rgba(59, 130, 246, 0.6)'
    },
    extendButton: {
        padding: '12px 24px',
        backgroundColor: '#f59e0b',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.2s ease',
        boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
    },
    extendButtonHover: {
        backgroundColor: '#d97706',
        transform: 'translateY(-1px)',
        boxShadow: '0 6px 16px rgba(245, 158, 11, 0.6)'
    },
    loading: {
        textAlign: 'center',
        padding: '40px',
        fontSize: '16px',
        color: '#64748b'
    },
    error: {
        color: '#dc2626',
        padding: '24px',
        backgroundColor: '#fef2f2',
        borderRadius: '8px',
        border: '1px solid #fecaca',
        textAlign: 'center',
        fontWeight: '500'
    },
    noData: {
        padding: '40px',
        textAlign: 'center',
        color: '#64748b',
        fontSize: '16px',
        fontStyle: 'italic'
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        marginBottom: '24px'
    },
    statsContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
    },
    statCard: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        border: '1px solid #e2e8f0'
    },
    statNumber: {
        fontSize: '32px',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '8px'
    },
    statLabel: {
        fontSize: '14px',
        color: '#64748b',
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
    }
};

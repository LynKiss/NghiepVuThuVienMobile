export const styles = {
    page: {
        padding: '24px',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh',
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    },
    container: {
        background: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        padding: '40px',
        maxWidth: '1400px',
        margin: '0 auto',
        border: '1px solid #e9ecef'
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
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
    },
    field: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },
    label: {
        fontWeight: '600',
        color: '#495057',
        fontSize: '15px',
        marginBottom: '4px'
    },
    input: {
        padding: '14px 18px',
        border: '2px solid #e9ecef',
        borderRadius: '10px',
        outline: 'none',
        fontSize: '15px',
        transition: 'all 0.3s ease',
        backgroundColor: '#ffffff',
        width: '100%',
        boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.1)',
        '&:focus': {
            borderColor: '#3498db',
            boxShadow: '0 0 0 3px rgba(52, 152, 219, 0.1)'
        }
    },
    inputNarrow: {
        padding: '14px 18px',
        border: '2px solid #e9ecef',
        borderRadius: '10px',
        outline: 'none',
        fontSize: '15px',
        transition: 'all 0.3s ease',
        backgroundColor: '#ffffff',
        width: '100%',
        maxWidth: '220px',
        boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.1)',
        '&:focus': {
            borderColor: '#3498db',
            boxShadow: '0 0 0 3px rgba(52, 152, 219, 0.1)'
        }
    },
    textarea: {
        width: '100%',
        borderRadius: '10px',
        border: '2px solid #e9ecef',
        padding: '14px 18px',
        fontSize: '15px',
        resize: 'vertical',
        backgroundColor: '#ffffff',
        transition: 'all 0.3s ease',
        boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.1)',
        '&:focus': {
            borderColor: '#3498db',
            boxShadow: '0 0 0 3px rgba(52, 152, 219, 0.1)'
        }
    },
    btnPrimary: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#ffffff',
        border: 'none',
        padding: '16px 32px',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '16px',
        transition: 'all 0.3s ease',
        alignSelf: 'center',
        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)'
        }
    },
    btnSecondary: {
        backgroundColor: '#6c757d',
        color: '#ffffff',
        border: 'none',
        padding: '16px 32px',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '16px',
        transition: 'all 0.3s ease',
        alignSelf: 'center',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)'
        }
    },
    twoCol: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px'
    },
    threeCol: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '24px'
    },
    fourCol: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr 1fr',
        gap: '20px'
    },
    previewImg: {
        width: '180px',
        height: '250px',
        objectFit: 'cover',
        borderRadius: '12px',
        border: '3px solid #e9ecef',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        marginTop: '10px'
    },
    previewSmall: {
        width: '140px',
        height: '180px',
        borderRadius: '10px',
        border: '3px solid #e9ecef',
        objectFit: 'cover',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        marginTop: '10px'
    },
    error: {
        color: '#e74c3c',
        fontSize: '13px',
        fontWeight: '500'
    },
    importBox: {
        background: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        padding: '32px',
        border: '1px solid #e9ecef'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        marginTop: '20px',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
    },
    thtd: {
        border: '1px solid #dee2e6',
        padding: '14px',
        textAlign: 'center',
        fontSize: '15px',
        backgroundColor: '#f8f9fa'
    },
    loading: {
        textAlign: 'center',
        fontSize: '20px',
        color: '#6c757d',
        padding: '50px'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
        marginTop: '24px'
    },
    card: {
        padding: '24px',
        border: '1px solid #e9ecef',
        borderRadius: '12px',
        backgroundColor: '#fff',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
        '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)'
        }
    },
    toggleContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
    },
    toggleLabel: {
        fontSize: '15px',
        fontWeight: '600',
        color: '#495057'
    },
    toggleSwitch: {
        position: 'relative',
        display: 'inline-block',
        width: '60px',
        height: '28px'
    },
    toggleInput: {
        opacity: 0,
        width: 0,
        height: 0
    },
    toggleSlider: {
        position: 'absolute',
        cursor: 'pointer',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#ccc',
        transition: '0.4s',
        borderRadius: '28px'
    },
    toggleSliderBefore: {
        position: 'absolute',
        content: '""',
        height: '22px',
        width: '22px',
        left: '3px',
        bottom: '3px',
        backgroundColor: 'white',
        transition: '0.4s',
        borderRadius: '50%'
    },
    toggleInputChecked: {
        backgroundColor: '#3498db'
    },
    toggleSliderChecked: {
        transform: 'translateX(32px)'
    },
    modal: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
    },
    modalContent: {
        backgroundColor: '#ffffff',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
        textAlign: 'center',
        maxWidth: '450px',
        width: '90%'
    },
    spinner: {
        border: '5px solid #f3f3f3',
        borderTop: '5px solid #3498db',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        animation: 'spin 1s linear infinite',
        margin: '0 auto 20px'
    },
    '@keyframes spin': {
        '0%': { transform: 'rotate(0deg)' },
        '100%': { transform: 'rotate(360deg)' }
    }
};

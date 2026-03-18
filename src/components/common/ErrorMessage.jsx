const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div style={{
      padding: '1.5rem',
      margin: '1rem 0',
      backgroundColor: '#f8d7da',
      border: '2px solid #dc3545',
      borderRadius: '8px',
      color: '#721c24'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '1.5rem' }}>⚠️</span>
        <strong>Error</strong>
      </div>
      <p style={{ margin: '0.5rem 0' }}>{message}</p>
      {onRetry && (
        <button 
          onClick={onRetry}
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ errorInfo });
        console.error('ErrorBoundary caught:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '40px', fontFamily: 'monospace', background: '#1a1a2e', color: '#e94560', minHeight: '100vh' }}>
                    <h1 style={{ color: '#e94560', fontSize: '24px', marginBottom: '16px' }}>Something went wrong!</h1>
                    <div style={{ background: '#16213e', padding: '20px', borderRadius: '8px', marginBottom: '16px' }}>
                        <h2 style={{ color: '#0f3460', fontSize: '18px', marginBottom: '8px' }}>Error:</h2>
                        <pre style={{ color: '#e94560', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                            {this.state.error && this.state.error.toString()}
                        </pre>
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        style={{ marginTop: '20px', padding: '10px 20px', background: '#e94560', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}
                    >
                        Reload Page
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;

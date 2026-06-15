import './Toast.css'

function Toast({ message, type }) {
    return (
        <div className={`toast toast-${type}`} role="alert">
            <span className="toast-icon">{type === 'success' ? '✅' : '❌'}</span>
            {message}
        </div>
    )
}

export default Toast

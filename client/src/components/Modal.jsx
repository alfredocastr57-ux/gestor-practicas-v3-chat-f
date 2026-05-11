function Modal({ isOpen, onClose, title, message, type = 'info' }) {
  if (!isOpen) return null;

  const iconos = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️'
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal modal-${type}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-icon">{iconos[type]}</span>
          <h3>{title}</h3>
        </div>
        <p className="modal-message">{message}</p>
        <button className="btn-modal" onClick={onClose}>Aceptar</button>
      </div>
    </div>
  );
}

export default Modal;

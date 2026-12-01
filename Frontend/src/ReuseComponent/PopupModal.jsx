import "./PopupModal.css";

function PopupModal({
  isOpen,
  type = "success", // "success" | "confirm"
  title,
  message,
  confirmText = "OK",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  isLoading = false,
}) {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay" role="dialog" aria-modal="true">
      <div className="popup-box">
        <div className={`popup-icon ${type === "confirm" ? "warning" : "success"}`}>
          {type === "confirm" ? "!" : "✓"}
        </div>

        <h3 className="popup-title">{title}</h3>
        <p className="popup-message">{message}</p>

        <div className="popup-actions">
          {type === "confirm" && (
            <button
              type="button"
              className="popup-btn cancel"
              onClick={onCancel}
              disabled={isLoading}
            >
              {cancelText}
            </button>
          )}
          <button
            type="button"
            className={`popup-btn ${type === "confirm" ? "danger" : "primary"}`}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PopupModal;

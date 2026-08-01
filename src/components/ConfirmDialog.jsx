function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  return (
    <div className="dialog-overlay" role="presentation" onMouseDown={onCancel}>
      <section
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 id="confirm-dialog-title">{title}</h2>
        <p>{message}</p>

        <div className="dialog-buttons">
          <button type="button" className="cancel-button" onClick={onCancel}>
            取消
          </button>
          <button type="button" className="confirm-delete-button" onClick={onConfirm}>
            確認刪除
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmDialog;

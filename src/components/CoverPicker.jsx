import { useRef } from "react";
import { resizeImage } from "../utils/image";

function CoverPicker({
  inputId,
  cover,
  setCover,
  error,
  setError,
  isProcessingImage,
  setIsProcessingImage,
}) {
  const fileInputRef = useRef(null);

  async function handleCoverChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError?.("請選擇圖片檔案");
      return;
    }

    setIsProcessingImage(true);

    try {
      const resized = await resizeImage(file);

      setCover(resized);
      setError?.("");
    } catch {
      setError?.("圖片處理失敗，請重新選擇");
    } finally {
      setIsProcessingImage(false);
      event.target.value = "";
    }
  }

  return (
    <div className="form-field">
      <label>封面</label>

      <div className="cover-picker">
        <div className="cover-preview">
          {cover ? (
            <img
              src={cover}
              alt="封面預覽"
            />
          ) : (
            <span>尚未選擇封面</span>
          )}
        </div>

        <div className="cover-picker-actions">
          <label
            htmlFor={inputId}
            className="file-select-button"
          >
            {isProcessingImage
              ? "處理圖片中…"
              : "選擇圖片"}
          </label>

          <input
            ref={fileInputRef}
            id={inputId}
            className="visually-hidden-file"
            type="file"
            accept="image/*"
            disabled={isProcessingImage}
            onChange={handleCoverChange}
          />

          {cover && (
            <button
              type="button"
              className="remove-cover-button"
              onClick={() => setCover("")}
            >
              移除封面
            </button>
          )}
        </div>
      </div>

      {error && (
        <p className="error-text">
          {error}
        </p>
      )}
    </div>
  );
}

export default CoverPicker;
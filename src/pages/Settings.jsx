import { useRef, useState } from "react";
import BackButton from "../components/BackButton";
import { APP_VERSION } from "../constants/version";
import {
  downloadBackup,
  readBackupFile,
} from "../utils/backup";

function Settings({
  animeList,
  movieList,
  seriesList,
  goHome,
  importBackup,
  clearAllData,
}) {
  const fileInputRef = useRef(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [showClearConfirm, setShowClearConfirm] =
    useState(false);
  const [isImporting, setIsImporting] = useState(false);

  function showMessage(text, type = "success") {
    setMessage(text);
    setMessageType(type);
  }

  function handleExport() {
    downloadBackup(animeList, movieList, seriesList);

    showMessage("備份檔案已下載。");
  }

  async function handleImport(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setIsImporting(true);
    setMessage("");

    try {
      const backup = await readBackupFile(file);

      const shouldImport = window.confirm(
        "匯入備份會覆蓋目前所有動畫、電影與劇集資料。\n\n確定要繼續嗎？",
      );

      if (!shouldImport) return;

      importBackup(backup);

      showMessage(
        `資料匯入完成。備份版本：v${backup.version}`,
      );
    } catch (error) {
      showMessage(
        error instanceof Error
          ? error.message
          : "匯入失敗，請重新嘗試。",
        "error",
      );
    } finally {
      setIsImporting(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function handleClearAll() {
    clearAllData();
    setShowClearConfirm(false);

    showMessage("所有收藏資料已清空。");
  }

  const totalWorks =
    animeList.length +
    movieList.length +
    seriesList.length;

  return (
    <main className="page settings-page">
      <BackButton onClick={goHome}>
        ← 回首頁
      </BackButton>

      <h1>設定</h1>

      <p className="subtitle">
        管理收藏資料與備份
      </p>

      {message && (
        <div
          className={`settings-message ${
            messageType === "error"
              ? "settings-message-error"
              : ""
          }`}
          role="status"
        >
          {message}
        </div>
      )}

      <section className="settings-card">
        <div>
          <h2>📤 匯出資料</h2>

          <p>
            將目前的 {totalWorks} 部作品下載為 JSON
            備份檔。
          </p>
        </div>

        <button
          type="button"
          className="primary-action settings-action"
          onClick={handleExport}
        >
          匯出備份
        </button>
      </section>

      <section className="settings-card">
        <div>
          <h2>📥 匯入資料</h2>

          <p>
            從 JSON 備份還原資料。匯入後會覆蓋目前收藏。
          </p>
        </div>

        <button
          type="button"
          className="secondary-action settings-action"
          disabled={isImporting}
          onClick={() => fileInputRef.current?.click()}
        >
          {isImporting ? "讀取中…" : "選擇備份檔"}
        </button>

        <input
          ref={fileInputRef}
          className="visually-hidden-file"
          type="file"
          accept=".json,application/json"
          onChange={handleImport}
        />
      </section>

      <section className="settings-card settings-danger-card">
        <div>
          <h2>🗑 清空全部資料</h2>

          <p>
            清除所有動畫、電影與劇集。此動作無法復原。
          </p>
        </div>

        <button
          type="button"
          className="settings-danger-button"
          onClick={() => setShowClearConfirm(true)}
        >
          清空全部資料
        </button>
      </section>

      <section className="settings-version">
        <span>My Media Archive</span>
        <strong>v{APP_VERSION}</strong>
      </section>

      {showClearConfirm && (
        <div
          className="dialog-overlay"
          role="presentation"
          onClick={() => setShowClearConfirm(false)}
        >
          <div
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-data-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="clear-data-title">
              確定清空所有收藏？
            </h2>

            <p>
              所有動畫、電影與劇集資料都會被刪除，而且無法復原。
            </p>

            <div className="dialog-buttons">
              <button
                type="button"
                className="cancel-button"
                onClick={() =>
                  setShowClearConfirm(false)
                }
              >
                取消
              </button>

              <button
                type="button"
                className="settings-confirm-delete"
                onClick={handleClearAll}
              >
                確認清空
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Settings;
import { useCallback, useEffect, useState } from "react";
import { TOAST_EVENT } from "../utils/personLookup";

function PersonToast({ duration = 3500 }) {
  const [person, setPerson] = useState(null);

  const closeToast = useCallback(() => {
    setPerson(null);
  }, []);

  useEffect(() => {
    function handleToast(event) {
      setPerson(event.detail ?? null);
    }

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => window.removeEventListener(TOAST_EVENT, handleToast);
  }, []);

  useEffect(() => {
    if (!person) return undefined;

    const timer = window.setTimeout(closeToast, duration);
    return () => window.clearTimeout(timer);
  }, [person, duration, closeToast]);

  if (!person) return null;

  const visibleTitles = [...new Set(person.titles)].slice(0, 3);
  const remainingCount = Math.max(0, person.workCount - visibleTitles.length);

  return (
    <aside
      className="person-toast"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <button
        type="button"
        className="person-toast-close"
        aria-label="關閉提示"
        onClick={closeToast}
      >
        ×
      </button>

      <div className="person-toast-title">💡 原來是他！</div>
      <strong className="person-toast-name">{person.name}</strong>
      <p className="person-toast-text">你之前也在這些作品中紀錄過：</p>

      <ul className="person-toast-list">
        {visibleTitles.map((title) => (
          <li key={title}>《{title}》</li>
        ))}
      </ul>

      {remainingCount > 0 && (
        <p className="person-toast-more">……等 {person.workCount} 部作品</p>
      )}
    </aside>
  );
}

export default PersonToast;

import { useEffect, useRef, useState } from "react";
import BackButton from "../components/BackButton";
import { animePlatforms } from "../data/platforms";
import { showExistingPersonToast } from "../utils/personLookup";

const EMPTY_CHARACTER = { character: "", voiceActor: "" };
const MAX_IMAGE_WIDTH = 900;
const MAX_IMAGE_HEIGHT = 1200;
const IMAGE_QUALITY = 0.82;

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("圖片讀取失敗"));
    reader.onload = () => {
      const image = new Image();

      image.onerror = () => reject(new Error("圖片格式無法讀取"));
      image.onload = () => {
        const scale = Math.min(
          1,
          MAX_IMAGE_WIDTH / image.width,
          MAX_IMAGE_HEIGHT / image.height,
        );
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("瀏覽器無法處理圖片"));
          return;
        }

        canvas.width = width;
        canvas.height = height;
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", IMAGE_QUALITY));
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

function AnimeForm({
  addAnime,
  updateAnime,
  editAnime,
  goBack,
}) {
  const fileInputRef = useRef(null);
  const [cover, setCover] = useState("");
  const [title, setTitle] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [platform, setPlatform] = useState(animePlatforms[0]);
  const [status, setStatus] = useState("已看完");
  const [review, setReview] = useState("");
  const [note, setNote] = useState("");
  const [characters, setCharacters] = useState([{ ...EMPTY_CHARACTER }]);
  const [errors, setErrors] = useState({});
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  useEffect(() => {
    if (!editAnime) {
      setCover("");
      setTitle("");
      setReleaseYear("");
      setPlatform(animePlatforms[0]);
      setStatus("已看完");
      setReview("");
      setNote("");
      setCharacters([{ ...EMPTY_CHARACTER }]);
      setErrors({});
      return;
    }

    setCover(editAnime.cover ?? "");
    setTitle(editAnime.title ?? "");
    setReleaseYear(editAnime.releaseYear ? String(editAnime.releaseYear) : "");
    setPlatform(editAnime.platform || animePlatforms[0]);
    setStatus(editAnime.status || "已看完");
    setReview(editAnime.review ?? "");
    setNote(editAnime.note ?? "");
    setCharacters(
      editAnime.characters.length > 0
        ? editAnime.characters.map((item) => ({ ...item }))
        : [{ ...EMPTY_CHARACTER }],
    );
    setErrors({});
  }, [editAnime]);

  async function handleCoverChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((current) => ({ ...current, cover: "請選擇圖片檔案" }));
      event.target.value = "";
      return;
    }

    setIsProcessingImage(true);
    setErrors((current) => ({ ...current, cover: "" }));

    try {
      const resizedCover = await resizeImage(file);
      setCover(resizedCover);
    } catch {
      setErrors((current) => ({ ...current, cover: "圖片處理失敗，請重新選擇" }));
    } finally {
      setIsProcessingImage(false);
      event.target.value = "";
    }
  }

  function removeCover() {
    setCover("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function addCharacter() {
    setCharacters((current) => [...current, { ...EMPTY_CHARACTER }]);
  }

  function removeCharacter(index) {
    if (characters.length === 1) return;

    setCharacters((current) => current.filter((_, itemIndex) => itemIndex !== index));
    setErrors((current) => {
      const nextErrors = {};

      Object.entries(current).forEach(([key, value]) => {
        const match = key.match(/^(character|voiceActor)-(\d+)$/);
        if (!match) {
          nextErrors[key] = value;
          return;
        }

        const fieldIndex = Number(match[2]);
        if (fieldIndex < index) nextErrors[key] = value;
        if (fieldIndex > index) nextErrors[`${match[1]}-${fieldIndex - 1}`] = value;
      });

      return nextErrors;
    });
  }

  function updateCharacter(index, field, value) {
    setCharacters((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );

    setErrors((current) => ({
      ...current,
      [`${field}-${index}`]: "",
    }));
  }

  function validateForm() {
    const nextErrors = {};

    if (title.trim() === "") {
      nextErrors.title = "請輸入作品名稱";
    }

    if (!/^\d{4}$/.test(releaseYear)) {
      nextErrors.releaseYear = "請輸入 4 位數上映年份";
    }

    characters.forEach((item, index) => {
      if (item.character.trim() !== "" && item.voiceActor.trim() === "") {
        nextErrors[`voiceActor-${index}`] = "請輸入聲優";
      }

      if (item.voiceActor.trim() !== "" && item.character.trim() === "") {
        nextErrors[`character-${index}`] = "請輸入角色";
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function saveAnime() {
    if (!validateForm() || isProcessingImage) return;

    const anime = {
      mediaType: "anime",
      cover,
      title: title.trim(),
      releaseYear,
      platform,
      status,
      review: review.trim(),
      note: note.trim(),
      characters: characters
        .filter(
          (item) => item.character.trim() !== "" || item.voiceActor.trim() !== "",
        )
        .map((item) => ({
          character: item.character.trim(),
          voiceActor: item.voiceActor.trim(),
        })),
    };

const result = editAnime
  ? updateAnime(editAnime.id, anime)
  : addAnime(anime);

if (!result.success) {
      setErrors((current) => ({
        ...current,
        title: result.message,
      }));
      return;
    }

    const previousVoiceActors = new Set(
      (editAnime?.characters ?? [])
        .map((item) => item.voiceActor?.trim().toLocaleLowerCase())
        .filter(Boolean),
    );

    const newVoiceActors = [
      ...new Set(
        anime.characters
          .map((item) => item.voiceActor)
          .filter(
            (name) =>
              name && !previousVoiceActors.has(name.toLocaleLowerCase()),
          ),
      ),
    ];

    showExistingPersonToast(newVoiceActors, {
      excludeMediaType: "anime",
      excludeMediaId: editAnime?.id ?? null,
    });
  }

  return (
    <main className="page">
      <BackButton onClick={goBack}>← 返回動畫</BackButton>

      <h1>{editAnime ? "編輯動畫" : "新增動畫"}</h1>

      <div className="form-field">
        <label>封面</label>
        <div className="cover-picker">
          <div className="cover-preview" aria-label="封面預覽">
            {cover ? (
              <img src={cover} alt="動畫封面預覽" />
            ) : (
              <span>尚未選擇封面</span>
            )}
          </div>

          <div className="cover-picker-actions">
            <label className="file-select-button" htmlFor="anime-cover">
              {isProcessingImage ? "處理圖片中…" : "選擇圖片"}
            </label>
            <input
              ref={fileInputRef}
              id="anime-cover"
              className="visually-hidden-file"
              type="file"
              accept="image/*"
              disabled={isProcessingImage}
              onChange={handleCoverChange}
            />
            {cover && (
              <button type="button" className="remove-cover-button" onClick={removeCover}>
                移除封面
              </button>
            )}
          </div>
        </div>
        {errors.cover && <p className="error-text">{errors.cover}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="anime-title">作品名稱</label>
        <input
          id="anime-title"
          type="text"
          placeholder="請輸入作品名稱"
          value={title}
          aria-invalid={Boolean(errors.title)}
          onChange={(event) => {
            setTitle(event.target.value);
            setErrors((current) => ({ ...current, title: "" }));
          }}
        />
        {errors.title && <p className="error-text">{errors.title}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="anime-release-year">上映年份</label>
        <input
          id="anime-release-year"
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="例如：2016"
          value={releaseYear}
          aria-invalid={Boolean(errors.releaseYear)}
          onChange={(event) => {
            setReleaseYear(event.target.value.replace(/\D/g, "").slice(0, 4));
            setErrors((current) => ({ ...current, releaseYear: "" }));
          }}
        />
        {errors.releaseYear && <p className="error-text">{errors.releaseYear}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="anime-platform">觀看平台</label>
        <select
          id="anime-platform"
          value={platform}
          onChange={(event) => setPlatform(event.target.value)}
        >
          {animePlatforms.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="anime-status">觀看狀態</label>
        <select
          id="anime-status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option>未開始</option>
          <option>觀看中</option>
          <option>已看完</option>
          <option>暫停／棄坑</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="anime-review">心得（選填）</label>
        <textarea
          id="anime-review"
          rows={5}
          placeholder="寫下你的觀看心得"
          value={review}
          onChange={(event) => setReview(event.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="anime-note">備註（選填）</label>
        <textarea
          id="anime-note"
          rows={3}
          placeholder="其他想記錄的內容"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>

      <h2 className="section-title">角色與聲優</h2>

      <div className="character-header" aria-hidden="true">
        <div>角色</div>
        <div>聲優</div>
        <div />
      </div>

      <div className="character-input-list">
        {characters.map((item, index) => (
          <div className="character-entry" key={index}>
            <div className="character-input-field">
              <input
                type="text"
                aria-label={`第 ${index + 1} 位角色`}
                placeholder="請輸入角色"
                value={item.character}
                aria-invalid={Boolean(errors[`character-${index}`])}
                onChange={(event) =>
                  updateCharacter(index, "character", event.target.value)
                }
              />
              {errors[`character-${index}`] && (
                <p className="error-text">{errors[`character-${index}`]}</p>
              )}
            </div>

            <div className="character-input-field">
              <input
                type="text"
                aria-label={`第 ${index + 1} 位聲優`}
                placeholder="請輸入聲優"
                value={item.voiceActor}
                aria-invalid={Boolean(errors[`voiceActor-${index}`])}
                onChange={(event) =>
                  updateCharacter(index, "voiceActor", event.target.value)
                }
              />
              {errors[`voiceActor-${index}`] && (
                <p className="error-text">{errors[`voiceActor-${index}`]}</p>
              )}
            </div>

            <button
              type="button"
              className="remove-character"
              aria-label={`刪除第 ${index + 1} 組角色與聲優`}
              disabled={characters.length === 1}
              onClick={() => removeCharacter(index)}
            >
              🗑
            </button>
          </div>
        ))}
      </div>

      <button type="button" className="secondary-action" onClick={addCharacter}>
        ＋ 新增角色
      </button>

      <button
        type="button"
        className="primary-action"
        disabled={isProcessingImage}
        onClick={saveAnime}
      >
        💾 {editAnime ? "儲存修改" : "儲存"}
      </button>
    </main>
  );
}

export default AnimeForm;

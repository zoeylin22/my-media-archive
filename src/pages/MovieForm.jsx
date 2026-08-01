import { useEffect, useRef, useState } from "react";
import CoverPicker from "../components/CoverPicker";
import BackButton from "../components/BackButton";
import ActorInput from "../components/ActorInput";
import { showExistingPersonToast } from "../utils/personLookup";
import { moviePlatforms } from "../data/platforms";


function MovieForm({
  addMovie,
  updateMovie,
  editMovie,
  goBack,
}) {
  const manualActorNamesRef = useRef(new Set());
  const [cover, setCover] = useState("");
  const [title, setTitle] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [platform, setPlatform] = useState(moviePlatforms[0]);
  const [status, setStatus] = useState("已看完");
  const [review, setReview] = useState("");
  const [note, setNote] = useState("");
  const [actors, setActors] = useState([]);
  const [errors, setErrors] = useState({});
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  useEffect(() => {
    manualActorNamesRef.current = new Set();

    if (!editMovie) {
      setCover(""); setTitle(""); setReleaseYear("");
      setPlatform(moviePlatforms[0]); setStatus("已看完");
      setReview(""); setNote(""); setActors([]); setErrors({});
      return;
    }
    setCover(editMovie.cover ?? "");
    setTitle(editMovie.title ?? "");
    setReleaseYear(editMovie.releaseYear ? String(editMovie.releaseYear) : "");
    setPlatform(editMovie.platform || moviePlatforms[0]);
    setStatus(editMovie.status || "已看完");
    setReview(editMovie.review ?? "");
    setNote(editMovie.note ?? "");
    setActors(editMovie.actors?.length ? [...editMovie.actors] : []);
    setErrors({});
  }, [editMovie]);

  function validateForm() {
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = "請輸入作品名稱";
    if (!/^\d{4}$/.test(releaseYear)) nextErrors.releaseYear = "請輸入 4 位數上映年份";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function saveMovie() {
    if (!validateForm() || isProcessingImage) return;
    const movie = {
      mediaType: "movie",
      cover,
      title: title.trim(),
      releaseYear,
      platform,
      status,
      review: review.trim(),
      note: note.trim(),
      actors: actors.map((actor) => actor.trim()).filter(Boolean),
    };
    const result = editMovie
  ? updateMovie(editMovie.id, movie)
  : addMovie(movie);

if (!result.success) {
  setErrors((current) => ({
    ...current,
    title: result.message,
  }));
  return;
}

    showExistingPersonToast([...manualActorNamesRef.current], {
      excludeMediaType: "movie",
      excludeMediaId: editMovie?.id ?? null,
    });
  }

  return (
    <main className="page">
      <BackButton onClick={goBack}>← 返回電影</BackButton>
      <h1>{editMovie ? "編輯電影" : "新增電影"}</h1>

      <CoverPicker
  inputId="movie-cover"
  cover={cover}
  setCover={setCover}
  error={errors.cover}
  setError={(message) =>
    setErrors((current) => ({
      ...current,
      cover: message,
    }))
  }
  isProcessingImage={isProcessingImage}
  setIsProcessingImage={setIsProcessingImage}
/>

      <div className="form-field"><label htmlFor="movie-title">作品名稱</label><input id="movie-title" value={title} aria-invalid={Boolean(errors.title)} onChange={(e) => { setTitle(e.target.value); setErrors((c) => ({ ...c, title: "" })); }} />{errors.title && <p className="error-text">{errors.title}</p>}</div>
      <div className="form-field"><label htmlFor="movie-year">上映年份</label><input id="movie-year" inputMode="numeric" maxLength={4} placeholder="例如：2014" value={releaseYear} aria-invalid={Boolean(errors.releaseYear)} onChange={(e) => { setReleaseYear(e.target.value.replace(/\D/g, "").slice(0, 4)); setErrors((c) => ({ ...c, releaseYear: "" })); }} />{errors.releaseYear && <p className="error-text">{errors.releaseYear}</p>}</div>
      <div className="form-field"><label htmlFor="movie-platform">觀看平台</label><select id="movie-platform" value={platform} onChange={(e) => setPlatform(e.target.value)}>{moviePlatforms.map((item) => <option key={item}>{item}</option>)}</select></div>
      <div className="form-field"><label htmlFor="movie-status">觀看狀態</label><select id="movie-status" value={status} onChange={(e) => setStatus(e.target.value)}><option>未開始</option><option>觀看中</option><option>已看完</option><option>暫停／棄劇</option></select></div>
      <div className="form-field"><label htmlFor="movie-review">心得（選填）</label><textarea id="movie-review" rows={5} value={review} onChange={(e) => setReview(e.target.value)} /></div>
      <div className="form-field"><label htmlFor="movie-note">備註（選填）</label><textarea id="movie-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></div>

      <h2 className="section-title">主演</h2>
      <ActorInput
        actors={actors}
        onChange={setActors}
        onManualAdd={(name) => manualActorNamesRef.current.add(name)}
        inputId="movie-actor-input"
      />
      <button type="button" className="primary-action" disabled={isProcessingImage} onClick={saveMovie}>💾 {editMovie ? "儲存修改" : "儲存"}</button>
    </main>
  );
}

export default MovieForm;

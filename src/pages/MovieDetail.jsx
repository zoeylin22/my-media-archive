import { useState } from "react";
import BackButton from "../components/BackButton";
import ConfirmDialog from "../components/ConfirmDialog";

function MovieDetail({ movie, goBack, goEdit, deleteMovie, openPerson }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  if (!movie) return <main className="page"><BackButton onClick={goBack}>← 返回電影</BackButton><p className="empty-text">找不到這部電影。</p></main>;

  return (
    <main className="page">
      <BackButton onClick={goBack}>← 返回電影</BackButton>
      <div className="detail-cover">{movie.cover ? <img src={movie.cover} alt={`${movie.title}封面`} /> : <span>🎞️</span>}</div>
      <h1>{movie.title}</h1>
      {movie.releaseYear && <p className="detail-year">{movie.releaseYear}</p>}
      <div className="media-meta detail-meta"><span>{movie.platform}</span><span>{movie.status}</span></div>
      {movie.review && <section className="text-section"><h2 className="section-title">心得</h2><p>{movie.review}</p></section>}
      {movie.note && <section className="text-section"><h2 className="section-title">備註</h2><p>{movie.note}</p></section>}
      <h2 className="section-title">主演</h2>
      {movie.actors.length === 0 ? <p className="empty-text">尚未新增主演</p> : movie.actors.map((actor) => <button type="button" className="actor-card" key={actor} onClick={() => openPerson(actor)}>👤 {actor} →</button>)}
      <div className="detail-actions"><button type="button" className="edit-button" onClick={goEdit}>✏ 編輯</button><button type="button" className="delete-button" onClick={() => setShowDeleteDialog(true)}>🗑 刪除</button></div>
      {showDeleteDialog && <ConfirmDialog title={`刪除「${movie.title}」？`} message="刪除後將無法復原。" onCancel={() => setShowDeleteDialog(false)} onConfirm={() => deleteMovie(movie.id)} />}
    </main>
  );
}
export default MovieDetail;

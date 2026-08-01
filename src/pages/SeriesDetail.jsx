import { useState } from "react";
import BackButton from "../components/BackButton";
import ConfirmDialog from "../components/ConfirmDialog";

function SeriesDetail({ series, goBack, goEdit, deleteSeries, openPerson }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  if (!series) return <main className="page"><BackButton onClick={goBack}>← 返回劇集</BackButton><p className="empty-text">找不到這部劇集。</p></main>;

  return (
    <main className="page">
      <BackButton onClick={goBack}>← 返回劇集</BackButton>
      <div className="detail-cover">{series.cover ? <img src={series.cover} alt={`${series.title}封面`} /> : <span>🎞️</span>}</div>
      <h1>{series.title}</h1>
      {series.releaseYear && <p className="detail-year">{series.releaseYear}</p>}
      <div className="media-meta detail-meta"><span>{series.platform}</span><span>{series.status}</span></div>
      {series.review && <section className="text-section"><h2 className="section-title">心得</h2><p>{series.review}</p></section>}
      {series.note && <section className="text-section"><h2 className="section-title">備註</h2><p>{series.note}</p></section>}
      <h2 className="section-title">主演</h2>
      {series.actors.length === 0 ? <p className="empty-text">尚未新增主演</p> : series.actors.map((actor) => <button type="button" className="actor-card" key={actor} onClick={() => openPerson(actor)}>👤 {actor} →</button>)}
      <div className="detail-actions"><button type="button" className="edit-button" onClick={goEdit}>✏ 編輯</button><button type="button" className="delete-button" onClick={() => setShowDeleteDialog(true)}>🗑 刪除</button></div>
      {showDeleteDialog && <ConfirmDialog title={`刪除「${series.title}」？`} message="刪除後將無法復原。" onCancel={() => setShowDeleteDialog(false)} onConfirm={() => deleteSeries(series.id)} />}
    </main>
  );
}
export default SeriesDetail;

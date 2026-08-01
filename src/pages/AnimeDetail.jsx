import { useState } from "react";
import BackButton from "../components/BackButton";
import CharacterCard from "../components/CharacterCard";
import ConfirmDialog from "../components/ConfirmDialog";

function AnimeDetail({ anime, goBack, goEdit, deleteAnime, openPerson }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  if (!anime) {
    return (
      <main className="page">
        <BackButton onClick={goBack}>← 返回動畫</BackButton>
        <p className="empty-text">找不到這部動畫。</p>
      </main>
    );
  }

  return (
    <main className="page">
      <BackButton onClick={goBack}>← 返回動畫</BackButton>

      <div className="detail-cover">
        {anime.cover ? (
          <img src={anime.cover} alt={`${anime.title}封面`} />
        ) : (
          <span aria-hidden="true">🎞️</span>
        )}
      </div>

      <h1>{anime.title}</h1>

      {anime.releaseYear && <p className="detail-year">{anime.releaseYear}</p>}

      <div className="media-meta detail-meta">
        <span>{anime.platform}</span>
        <span>{anime.status}</span>
      </div>

      {anime.review && (
        <section className="text-section">
          <h2 className="section-title">心得</h2>
          <p>{anime.review}</p>
        </section>
      )}

      {anime.note && (
        <section className="text-section">
          <h2 className="section-title">備註</h2>
          <p>{anime.note}</p>
        </section>
      )}

      <h2 className="section-title">角色與聲優</h2>

      {anime.characters.length === 0 ? (
        <p className="empty-text">尚未新增角色</p>
      ) : (
        anime.characters.map((item, index) => (
          <CharacterCard
            key={`${item.character}-${item.voiceActor}-${index}`}
            character={item.character}
            voiceActor={item.voiceActor}
            onVoiceActorClick={
              item.voiceActor ? () => openPerson(item.voiceActor) : undefined
            }
          />
        ))
      )}

      <div className="detail-actions">
        <button type="button" className="edit-button" onClick={goEdit}>
          ✏ 編輯
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={() => setShowDeleteDialog(true)}
        >
          🗑 刪除
        </button>
      </div>

      {showDeleteDialog && (
        <ConfirmDialog
          title={`刪除「${anime.title}」？`}
          message="刪除後將無法復原。"
          onCancel={() => setShowDeleteDialog(false)}
          onConfirm={() => deleteAnime(anime.id)}
        />
      )}
    </main>
  );
}

export default AnimeDetail;

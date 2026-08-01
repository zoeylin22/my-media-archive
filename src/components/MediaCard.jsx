function MediaCard({ media, onClick, showCharacterCount = true }) {
  const characterCount = Array.isArray(media.characters) ? media.characters.length : 0;
  return (
    <button type="button" className="media-card" onClick={onClick}>
      <div className="media-card-cover">{media.cover ? <img src={media.cover} alt={`${media.title}封面`} /> : <span aria-hidden="true">🎞️</span>}</div>
      <div className="media-card-content">
        <h2>{media.title}</h2>
        {media.releaseYear && <p className="media-year">{media.releaseYear}</p>}
        <div className="media-meta"><span>{media.platform}</span><span>{media.status}</span></div>
        {showCharacterCount && <p>👥 共 {characterCount} 位角色</p>}
      </div>
    </button>
  );
}
export default MediaCard;

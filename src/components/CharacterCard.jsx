function CharacterCard({ character, voiceActor, onVoiceActorClick }) {
  return (
    <article className="character-card">
      <div className="character-name">👤 {character}</div>

      {onVoiceActorClick && voiceActor ? (
        <button
          type="button"
          className="voice-actor voice-actor-link"
          onClick={onVoiceActorClick}
        >
          🎙 {voiceActor} →
        </button>
      ) : (
        <div className="voice-actor">🎙 {voiceActor}</div>
      )}
    </article>
  );
}

export default CharacterCard;

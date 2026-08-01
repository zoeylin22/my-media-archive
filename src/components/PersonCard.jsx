function PersonCard({ person, onClick }) {
  return (
    <button
      type="button"
      className="person-card"
      onClick={onClick}
    >
      <div
        className="person-card-icon"
        aria-hidden="true"
      >
        👤
      </div>

      <div className="person-card-content">

        <div className="person-card-heading">
          <h2>{person.name}</h2>

          <span>{person.type}</span>
        </div>

        <p>
          {person.type.includes("聲優")
            ? `${person.roleCount} 個角色・${person.workCount} 部作品`
            : `${person.workCount} 部作品`}
        </p>

      </div>
    </button>
  );
}

export default PersonCard;
import BackButton from "../components/BackButton";

function PersonDetail({
  person,
  goBack,
  openAnime,
  openMovie,
  openSeries,
}) {
  if (!person) {
    return (
      <main className="page">
        <BackButton onClick={goBack}>
          ← 返回人物
        </BackButton>

        <p className="empty-text">
          找不到這位人物。
        </p>
      </main>
    );
  }

  const works = new Map();

  person.entries.forEach((entry) => {
    const key = `${entry.mediaType}:${entry.mediaId}`;

    if (!works.has(key)) {
      works.set(key, {
        ...entry,
        roles: [],
      });
    }

    if (entry.role) {
      works.get(key).roles.push(entry.role);
    }
  });

  function openWork(work) {
    if (work.mediaType === "anime") {
      openAnime(work.mediaId);
      return;
    }

    if (work.mediaType === "movie") {
      openMovie(work.mediaId);
      return;
    }

    openSeries(work.mediaId);
  }

  function getWorkDescription(work) {
    if (work.mediaType === "anime") {
      return `角色：${work.roles.join("、") || "未填寫"}`;
    }

    return "主演";
  }

  return (
    <main className="page person-detail-page">

      <BackButton onClick={goBack}>
        ← 返回人物
      </BackButton>

      <div className="person-detail-icon">
        👤
      </div>

      <h1>{person.name}</h1>

      <p className="subtitle">
        {person.type.includes("聲優")
          ? `${person.roleCount} 個角色・${person.workCount} 部作品`
          : `${person.workCount} 部作品`}
      </p>

      <h2 className="section-title">
        出演作品
      </h2>

      <section className="person-work-list">

        {[...works.values()].map((work) => (

          <button
            type="button"
            className="person-work-card"
            key={`${work.mediaType}:${work.mediaId}`}
            onClick={() => openWork(work)}
          >
            <h3>{work.mediaTitle}</h3>

            <p>{getWorkDescription(work)}</p>

            <span>
              查看作品 →
            </span>

          </button>

        ))}

      </section>

    </main>
  );
}

export default PersonDetail;
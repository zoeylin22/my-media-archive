import BackButton from "../components/BackButton";

function Statistics({
  animeList,
  movieList,
  seriesList,
  people,
  goHome,
}) {
  const allMedia = [
    ...animeList,
    ...movieList,
    ...seriesList,
  ];

  const totalWorks = allMedia.length;

  const animeCount = animeList.length;
  const movieCount = movieList.length;
  const seriesCount = seriesList.length;

  const completedCount = allMedia.filter(
    (item) => item.status === "已看完"
  ).length;

  const watchingCount = allMedia.filter(
    (item) => item.status === "觀看中"
  ).length;

  const notStartedCount = allMedia.filter(
    (item) => item.status === "未開始"
  ).length;

  const pausedCount = allMedia.filter(
    (item) =>
      item.status === "暫停" ||
      item.status === "棄劇" ||
      item.status === "暫停／棄劇"
  ).length;

  const voiceActorCount = people.filter((person) =>
    person.type.includes("聲優")
  ).length;

  const actorCount = people.filter((person) =>
    person.type.includes("演員")
  ).length;

  const yearMap = {};

  allMedia.forEach((item) => {
    if (!item.releaseYear) return;

    yearMap[item.releaseYear] =
      (yearMap[item.releaseYear] ?? 0) + 1;
  });

  const yearList = Object.entries(yearMap)
    .sort((a, b) => Number(b[0]) - Number(a[0]));

  return (
    <main className="page">

      <BackButton onClick={goHome}>
        ← 回首頁
      </BackButton>

      <h1>統計</h1>

      <div className="statistics-grid">

        <section className="statistics-card">

          <h2>📚 作品總數</h2>

          <p className="statistics-number">
            {totalWorks}
          </p>

          <span>部作品</span>

        </section>

        <section className="statistics-card">

          <h2>📺 類型統計</h2>

          <ul>

            <li>動畫：{animeCount}</li>

            <li>電影：{movieCount}</li>

            <li>劇集：{seriesCount}</li>

          </ul>

        </section>

        <section className="statistics-card">

          <h2>👀 觀看狀態</h2>

          <ul>

            <li>已看完：{completedCount}</li>

            <li>觀看中：{watchingCount}</li>

            <li>未開始：{notStartedCount}</li>

            <li>暫停／棄劇：{pausedCount}</li>

          </ul>

        </section>
                <section className="statistics-card">

          <h2>👤 人物統計</h2>

          <ul>

            <li>聲優：{voiceActorCount}</li>

            <li>演員：{actorCount}</li>

          </ul>

        </section>

        <section className="statistics-card statistics-year">

          <h2>📅 上映年份</h2>

          {yearList.length === 0 ? (

            <p>目前沒有年份資料</p>

          ) : (

            <ul>

              {yearList.map(([year, count]) => (

                <li key={year}>

                  <span>{year}</span>

                  <strong>{count} 部</strong>

                </li>

              ))}

            </ul>

          )}

        </section>

      </div>

    </main>

  );
}

export default Statistics;
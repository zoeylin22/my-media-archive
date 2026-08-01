import BackButton from "../components/BackButton";
import MediaCard from "../components/MediaCard";

function Series({ seriesList, searchText, goAdd, goHome, openSeries }) {
  const keyword = (searchText ?? "").trim().toLocaleLowerCase();

  const filteredSeries = seriesList.filter((series) => {
    if (!keyword) return true;

    const searchableText = [
      series.title,
      series.platform,
      ...(series.actors ?? []),
    ]
      .join(" ")
      .toLocaleLowerCase();

    return searchableText.includes(keyword);
  });

  let subtitle = `目前顯示 ${filteredSeries.length} 部劇集`;
  if (seriesList.length === 0) subtitle = "目前還沒有任何劇集";
  if (seriesList.length > 0 && filteredSeries.length === 0) {
    subtitle = "目前沒有符合搜尋的劇集";
  }

  return (
    <main className="page">
      <BackButton onClick={goHome}>← 回首頁</BackButton>
      <h1>劇集收藏</h1>
      <p className="subtitle">{subtitle}</p>

      <button type="button" className="menu-card" onClick={goAdd}>
        <span>{seriesList.length === 0 ? "新增第一部劇集" : "新增劇集"}</span>
        <span aria-hidden="true">➕</span>
      </button>

      <section className="anime-list" aria-label="劇集收藏列表">
        {filteredSeries.map((series) => (
          <MediaCard
            key={series.id}
            media={series}
            showCharacterCount={false}
            onClick={() => openSeries(series.id)}
          />
        ))}
      </section>
    </main>
  );
}

export default Series;

import BackButton from "../components/BackButton";
import MediaCard from "../components/MediaCard";

function Anime({ animeList, searchText, goAdd, goHome, openAnime }) {
  const keyword = (searchText ?? "").trim().toLocaleLowerCase();

  const filteredAnime = animeList.filter((anime) => {
    if (keyword === "") return true;

    const title = (anime.title ?? "").toLocaleLowerCase();
    const platform = (anime.platform ?? "").toLocaleLowerCase();
    const characters = (anime.characters ?? [])
      .map((item) => item.character ?? "")
      .join(" ")
      .toLocaleLowerCase();
    const voiceActors = (anime.characters ?? [])
      .map((item) => item.voiceActor ?? "")
      .join(" ")
      .toLocaleLowerCase();

    return (
      title.includes(keyword) ||
      platform.includes(keyword) ||
      characters.includes(keyword) ||
      voiceActors.includes(keyword)
    );
  });

  let subtitle = `目前顯示 ${filteredAnime.length} 部動畫`;
  if (animeList.length === 0) subtitle = "目前還沒有任何動畫";
  if (animeList.length > 0 && filteredAnime.length === 0) {
    subtitle = "目前沒有符合搜尋的動畫";
  }

  return (
    <main className="page">
      <BackButton onClick={goHome}>← 回首頁</BackButton>

      <h1>動畫收藏</h1>
      <p className="subtitle">{subtitle}</p>

      <button type="button" className="menu-card" onClick={goAdd}>
        <span>{animeList.length === 0 ? "新增第一部動畫" : "新增動畫"}</span>
        <span aria-hidden="true">➕</span>
      </button>

      <section className="anime-list" aria-label="動畫收藏列表">
        {filteredAnime.map((anime) => (
          <MediaCard
            key={anime.id}
            media={anime}
            onClick={() => openAnime(anime.id)}
          />
        ))}
      </section>
    </main>
  );
}

export default Anime;

import BackButton from "../components/BackButton";
import MediaCard from "../components/MediaCard";

function Movie({ movieList, searchText, goAdd, goHome, openMovie }) {
  const keyword = (searchText ?? "").trim().toLocaleLowerCase();

  const filteredMovies = movieList.filter((movie) => {
    if (!keyword) return true;

    const searchableText = [
      movie.title,
      movie.platform,
      ...(movie.actors ?? []),
    ]
      .join(" ")
      .toLocaleLowerCase();

    return searchableText.includes(keyword);
  });

  let subtitle = `目前顯示 ${filteredMovies.length} 部電影`;
  if (movieList.length === 0) subtitle = "目前還沒有任何電影";
  if (movieList.length > 0 && filteredMovies.length === 0) {
    subtitle = "目前沒有符合搜尋的電影";
  }

  return (
    <main className="page">
      <BackButton onClick={goHome}>← 回首頁</BackButton>
      <h1>電影收藏</h1>
      <p className="subtitle">{subtitle}</p>

      <button type="button" className="menu-card" onClick={goAdd}>
        <span>{movieList.length === 0 ? "新增第一部電影" : "新增電影"}</span>
        <span aria-hidden="true">➕</span>
      </button>

      <section className="anime-list" aria-label="電影收藏列表">
        {filteredMovies.map((movie) => (
          <MediaCard
            key={movie.id}
            media={movie}
            showCharacterCount={false}
            onClick={() => openMovie(movie.id)}
          />
        ))}
      </section>
    </main>
  );
}

export default Movie;

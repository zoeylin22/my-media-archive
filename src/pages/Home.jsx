function Home({
  goAnime,
  goMovie,
  goSeries,
  goPeople,
  goStatistics,
  goSettings,
  searchText,
  setSearchText,
}) {
  return (
    <main className="page home-page">
      <h1>My Media Archive</h1>

      <p className="subtitle">
        收藏你的電影、動畫與劇集
      </p>

      <input
        type="text"
        placeholder="🔍 搜尋作品、角色、聲優、演員..."
        value={searchText}
        onChange={(event) =>
          setSearchText(event.target.value)
        }
      />

      <button
        type="button"
        className="menu-card"
        onClick={goAnime}
      >
        <span>動畫</span>
        <span>🎌</span>
      </button>

      <button
        type="button"
        className="menu-card"
        onClick={goMovie}
      >
        <span>電影</span>
        <span>🎬</span>
      </button>

      <button
        type="button"
        className="menu-card"
        onClick={goSeries}
      >
        <span>劇集</span>
        <span>📺</span>
      </button>

      <button
        type="button"
        className="menu-card"
        onClick={goPeople}
      >
        <span>人物</span>
        <span>👤</span>
      </button>

      <button
        type="button"
        className="menu-card"
        onClick={goStatistics}
      >
        <span>統計</span>
        <span>📊</span>
      </button>

      <button
        type="button"
        className="menu-card"
        onClick={goSettings}
      >
        <span>設定</span>
        <span>⚙️</span>
      </button>
    </main>
  );
}

export default Home;
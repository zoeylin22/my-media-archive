import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Home from "./pages/Home";
import Anime from "./pages/Anime";
import AnimeForm from "./pages/AnimeForm";
import AnimeDetail from "./pages/AnimeDetail";
import Movie from "./pages/Movie";
import MovieForm from "./pages/MovieForm";
import MovieDetail from "./pages/MovieDetail";
import Series from "./pages/Series";
import SeriesForm from "./pages/SeriesForm";
import SeriesDetail from "./pages/SeriesDetail";
import People from "./pages/People";
import PersonDetail from "./pages/PersonDetail";
import Statistics from "./pages/Statistics";
import Settings from "./pages/Settings";
import { buildPeople, findPersonByName } from "./utils/people";

const ANIME_KEY = "my-media-archive-anime";
const MOVIE_KEY = "my-media-archive-movie";
const SERIES_KEY = "my-media-archive-series";

const createId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;

const normalizeTitle = (title = "") => title.trim().toLocaleLowerCase();

function normalizeAnime(anime) {
  return {
    id: anime?.id ?? createId(),
    mediaType: "anime",
    cover: anime?.cover ?? "",
    title: anime?.title ?? "",
    releaseYear: anime?.releaseYear ? String(anime.releaseYear) : "",
    platform: anime?.platform ?? "",
    status: anime?.status ?? "未開始",
    review: anime?.review ?? "",
    note: anime?.note ?? "",
    characters: Array.isArray(anime?.characters) ? anime.characters : [],
  };
}

function normalizeMovie(movie) {
  return {
    id: movie?.id ?? createId(),
    mediaType: "movie",
    cover: movie?.cover ?? "",
    title: movie?.title ?? "",
    releaseYear: movie?.releaseYear ? String(movie.releaseYear) : "",
    platform: movie?.platform ?? "",
    status: movie?.status ?? "未開始",
    review: movie?.review ?? "",
    note: movie?.note ?? "",
    actors: Array.isArray(movie?.actors)
      ? movie.actors.filter((item) => typeof item === "string")
      : [],
  };
}

function normalizeSeries(series) {
  return {
    id: series?.id ?? createId(),
    mediaType: "series",
    cover: series?.cover ?? "",
    title: series?.title ?? "",
    releaseYear: series?.releaseYear ? String(series.releaseYear) : "",
    platform: series?.platform ?? "",
    status: series?.status ?? "未開始",
    review: series?.review ?? "",
    note: series?.note ?? "",
    actors: Array.isArray(series?.actors)
      ? series.actors.filter((item) => typeof item === "string")
      : [],
  };
}

function loadList(key, normalize) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.map(normalize) : [];
  } catch {
    return [];
  }
}

function App() {
  const [page, setPage] = useState("home");
  const [animeList, setAnimeList] = useState(() =>
    loadList(ANIME_KEY, normalizeAnime),
  );
  const [movieList, setMovieList] = useState(() =>
    loadList(MOVIE_KEY, normalizeMovie),
  );
  const [seriesList, setSeriesList] = useState(() =>
    loadList(SERIES_KEY, normalizeSeries),
  );
  const [searchText, setSearchText] = useState("");
  const [selectedAnimeId, setSelectedAnimeId] = useState(null);
  const [editingAnimeId, setEditingAnimeId] = useState(null);
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [editingMovieId, setEditingMovieId] = useState(null);
  const [selectedSeriesId, setSelectedSeriesId] = useState(null);
  const [editingSeriesId, setEditingSeriesId] = useState(null);
  const [selectedPersonName, setSelectedPersonName] = useState(null);
  const [returnPage, setReturnPage] = useState("people");

  const people = useMemo(
    () => buildPeople(animeList, movieList, seriesList),
    [animeList, movieList, seriesList],
  );

  const selectedAnime =
    animeList.find((item) => item.id === selectedAnimeId) ?? null;
  const editingAnime =
    animeList.find((item) => item.id === editingAnimeId) ?? null;
  const selectedMovie =
    movieList.find((item) => item.id === selectedMovieId) ?? null;
  const editingMovie =
    movieList.find((item) => item.id === editingMovieId) ?? null;
  const selectedSeries =
    seriesList.find((item) => item.id === selectedSeriesId) ?? null;
  const editingSeries =
    seriesList.find((item) => item.id === editingSeriesId) ?? null;
  const selectedPerson = findPersonByName(people, selectedPersonName);

  useEffect(() => {
    try {
      localStorage.setItem(ANIME_KEY, JSON.stringify(animeList));
    } catch {}
  }, [animeList]);

  useEffect(() => {
    try {
      localStorage.setItem(MOVIE_KEY, JSON.stringify(movieList));
    } catch {}
  }, [movieList]);

  useEffect(() => {
    try {
      localStorage.setItem(SERIES_KEY, JSON.stringify(seriesList));
    } catch {}
  }, [seriesList]);

  function makeCrud({
    list,
    setList,
    normalize,
    listPage,
    detailPage,
    setSelected,
    setEditing,
  }) {
    return {
      add(item) {
        const duplicate = list.some(
          (current) =>
            normalizeTitle(current.title) === normalizeTitle(item.title),
        );

        if (duplicate) {
          return { success: false, message: "這部作品已經收藏過了" };
        }

        const value = normalize({ ...item, id: createId() });
        setList((current) => [...current, value]);
        setEditing(null);
        setPage(listPage);
        return { success: true };
      },

      update(id, item) {
        const duplicate = list.some(
          (current) =>
            current.id !== id &&
            normalizeTitle(current.title) === normalizeTitle(item.title),
        );

        if (duplicate) {
          return { success: false, message: "這部作品已經收藏過了" };
        }

        setList((current) =>
          current.map((entry) =>
            entry.id === id ? normalize({ ...item, id }) : entry,
          ),
        );
        setSelected(id);
        setEditing(null);
        setPage(detailPage);
        return { success: true };
      },

      delete(id) {
        setList((current) => current.filter((entry) => entry.id !== id));
        setSelected(null);
        setEditing(null);
        setPage(listPage);
      },
    };
  }

  const animeCrud = makeCrud({
    list: animeList,
    setList: setAnimeList,
    normalize: normalizeAnime,
    listPage: "anime",
    detailPage: "animeDetail",
    setSelected: setSelectedAnimeId,
    setEditing: setEditingAnimeId,
  });

  const movieCrud = makeCrud({
    list: movieList,
    setList: setMovieList,
    normalize: normalizeMovie,
    listPage: "movie",
    detailPage: "movieDetail",
    setSelected: setSelectedMovieId,
    setEditing: setEditingMovieId,
  });

  const seriesCrud = makeCrud({
    list: seriesList,
    setList: setSeriesList,
    normalize: normalizeSeries,
    listPage: "series",
    detailPage: "seriesDetail",
    setSelected: setSelectedSeriesId,
    setEditing: setEditingSeriesId,
  });

  const openPerson = (name) => {
    setSelectedPersonName(name);
    setPage("personDetail");
  };

  const openAnime = (id, from = "anime") => {
    setSelectedAnimeId(id);
    setEditingAnimeId(null);
    setReturnPage(from);
    setPage("animeDetail");
  };

  const openMovie = (id, from = "movie") => {
    setSelectedMovieId(id);
    setEditingMovieId(null);
    setReturnPage(from);
    setPage("movieDetail");
  };

  const openSeries = (id, from = "series") => {
    setSelectedSeriesId(id);
    setEditingSeriesId(null);
    setReturnPage(from);
    setPage("seriesDetail");
  };

  function importBackup(data) {
  setAnimeList(
    Array.isArray(data.anime)
      ? data.anime.map(normalizeAnime)
      : [],
  );

  setMovieList(
    Array.isArray(data.movie)
      ? data.movie.map(normalizeMovie)
      : [],
  );

  setSeriesList(
    Array.isArray(data.series)
      ? data.series.map(normalizeSeries)
      : [],
  );

  setPage("home");
}

function clearAllData() {
  setAnimeList([]);
  setMovieList([]);
  setSeriesList([]);

  setSelectedAnimeId(null);
  setSelectedMovieId(null);
  setSelectedSeriesId(null);

  setEditingAnimeId(null);
  setEditingMovieId(null);
  setEditingSeriesId(null);

  setSelectedPersonName(null);

  setPage("home");
}

  if (page === "home") {
    return (
      <Home
        goAnime={() => setPage("anime")}
        goMovie={() => setPage("movie")}
        goSeries={() => setPage("series")}
        goPeople={() => setPage("people")}
        goStatistics={() => setPage("statistics")}
        goSettings={() => setPage("settings")}
        searchText={searchText}
        setSearchText={setSearchText}
      />
    );
  }

  if (page === "anime") {
    return (
      <Anime
        animeList={animeList}
        searchText={searchText}
        goAdd={() => {
          setEditingAnimeId(null);
          setPage("animeForm");
        }}
        goHome={() => setPage("home")}
        openAnime={(id) => openAnime(id, "anime")}
      />
    );
  }

  if (page === "animeForm") {
    return (
      <AnimeForm
        addAnime={animeCrud.add}
        updateAnime={animeCrud.update}
        editAnime={editingAnime}
        goBack={() => setPage(editingAnime ? "animeDetail" : "anime")}
      />
    );
  }

  if (page === "animeDetail") {
    return (
      <AnimeDetail
        anime={selectedAnime}
        goBack={() => setPage(returnPage)}
        goEdit={() => {
          setEditingAnimeId(selectedAnimeId);
          setPage("animeForm");
        }}
        deleteAnime={animeCrud.delete}
        openPerson={openPerson}
      />
    );
  }

  if (page === "movie") {
    return (
      <Movie
        movieList={movieList}
        searchText={searchText}
        goAdd={() => {
          setEditingMovieId(null);
          setPage("movieForm");
        }}
        goHome={() => setPage("home")}
        openMovie={(id) => openMovie(id, "movie")}
      />
    );
  }

  if (page === "movieForm") {
    return (
      <MovieForm
  addMovie={movieCrud.add}
  updateMovie={movieCrud.update}
  editMovie={editingMovie}
  goBack={() => setPage(editingMovie ? "movieDetail" : "movie")}
/>
    );
  }

  if (page === "movieDetail") {
    return (
      <MovieDetail
        movie={selectedMovie}
        goBack={() => setPage(returnPage)}
        goEdit={() => {
          setEditingMovieId(selectedMovieId);
          setPage("movieForm");
        }}
        deleteMovie={movieCrud.delete}
        openPerson={openPerson}
      />
    );
  }

  if (page === "series") {
    return (
      <Series
        seriesList={seriesList}
        searchText={searchText}
        goAdd={() => {
          setEditingSeriesId(null);
          setPage("seriesForm");
        }}
        goHome={() => setPage("home")}
        openSeries={(id) => openSeries(id, "series")}
      />
    );
  }

  if (page === "seriesForm") {
    return (
      <SeriesForm
        addSeries={seriesCrud.add}
        updateSeries={seriesCrud.update}
        editSeries={editingSeries}
        goBack={() => setPage(editingSeries ? "seriesDetail" : "series")}
      />
    );
  }

  if (page === "seriesDetail") {
    return (
      <SeriesDetail
        series={selectedSeries}
        goBack={() => setPage(returnPage)}
        goEdit={() => {
          setEditingSeriesId(selectedSeriesId);
          setPage("seriesForm");
        }}
        deleteSeries={seriesCrud.delete}
        openPerson={openPerson}
      />
    );
  }

  if (page === "people") {
    return (
      <People
        people={people}
        goHome={() => setPage("home")}
        openPerson={openPerson}
      />
    );
  }

  if (page === "personDetail") {
    return (
      <PersonDetail
        person={selectedPerson}
        goBack={() => setPage("people")}
        openAnime={(id) => openAnime(id, "personDetail")}
        openMovie={(id) => openMovie(id, "personDetail")}
        openSeries={(id) => openSeries(id, "personDetail")}
      />
    );
  }

  if (page === "statistics") {
  return (
    <Statistics
      animeList={animeList}
      movieList={movieList}
      seriesList={seriesList}
      people={people}
      goHome={() => setPage("home")}
    />
  );
}

if (page === "settings") {
  return (
    <Settings
      animeList={animeList}
      movieList={movieList}
      seriesList={seriesList}
      goHome={() => setPage("home")}
      importBackup={importBackup}
      clearAllData={clearAllData}
    />
  );
}

  return (
  <>
  </>
);
}

export default App;

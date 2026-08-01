const ANIME_KEY = "my-media-archive-anime";
const MOVIE_KEY = "my-media-archive-movie";
const SERIES_KEY = "my-media-archive-series";
const TOAST_EVENT = "my-media-archive:person-toast";

function normalizeName(name = "") {
  return name.trim().toLocaleLowerCase();
}

function loadList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function findExistingWorks(
  name,
  { excludeMediaType = "", excludeMediaId = null } = {},
) {
  const keyword = normalizeName(name);
  if (!keyword) return null;

  const titles = [];
  const seenWorks = new Set();

  function addWork(mediaType, media) {
    if (
      mediaType === excludeMediaType &&
      excludeMediaId != null &&
      media.id === excludeMediaId
    ) {
      return;
    }

    const key = `${mediaType}:${media.id ?? media.title}`;
    if (seenWorks.has(key)) return;

    seenWorks.add(key);
    titles.push(media.title || "未命名作品");
  }

  loadList(ANIME_KEY).forEach((anime) => {
    const matched = (anime.characters ?? []).some(
      (item) => normalizeName(item.voiceActor) === keyword,
    );
    if (matched) addWork("anime", anime);
  });

  loadList(MOVIE_KEY).forEach((movie) => {
    const matched = (movie.actors ?? []).some(
      (actor) => normalizeName(actor) === keyword,
    );
    if (matched) addWork("movie", movie);
  });

  loadList(SERIES_KEY).forEach((series) => {
    const matched = (series.actors ?? []).some(
      (actor) => normalizeName(actor) === keyword,
    );
    if (matched) addWork("series", series);
  });

  if (titles.length === 0) return null;

  return {
    name: name.trim(),
    workCount: titles.length,
    titles,
  };
}

export function showExistingPersonToast(names, options = {}) {
  const uniqueNames = [...new Set((names ?? []).map((name) => name.trim()).filter(Boolean))];

  for (const name of uniqueNames) {
    const person = findExistingWorks(name, options);
    if (!person) continue;

    window.dispatchEvent(
      new CustomEvent(TOAST_EVENT, {
        detail: {
          ...person,
          toastId: `${Date.now()}-${Math.random()}`,
        },
      }),
    );

    return true;
  }

  return false;
}

export { TOAST_EVENT };

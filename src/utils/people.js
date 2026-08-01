function normalizeName(name = "") {
  return name.trim();
}

export function buildPeople(
  animeList = [],
  movieList = [],
  seriesList = []
) {
  const peopleMap = new Map();

  function ensurePerson(name, type) {
    if (!peopleMap.has(name)) {
      peopleMap.set(name, {
        name,
        types: new Set(),
        entries: [],
        workIds: new Set(),
      });
    }

    const person = peopleMap.get(name);
    person.types.add(type);

    return person;
  }

  animeList.forEach((anime) => {
    (anime.characters ?? []).forEach((item) => {
      const name = normalizeName(item.voiceActor);
      if (!name) return;

      const person = ensurePerson(name, "聲優");

      person.entries.push({
        mediaType: "anime",
        mediaId: anime.id,
        mediaTitle: anime.title,
        role: normalizeName(item.character),
      });

      person.workIds.add(`anime:${anime.id}`);
    });
  });

  movieList.forEach((movie) => {
    (movie.actors ?? []).forEach((actor) => {
      const name = normalizeName(actor);
      if (!name) return;

      const person = ensurePerson(name, "演員");

      person.entries.push({
        mediaType: "movie",
        mediaId: movie.id,
        mediaTitle: movie.title,
        role: "",
      });

      person.workIds.add(`movie:${movie.id}`);
    });
  });

  seriesList.forEach((series) => {
    (series.actors ?? []).forEach((actor) => {
      const name = normalizeName(actor);
      if (!name) return;

      const person = ensurePerson(name, "演員");

      person.entries.push({
        mediaType: "series",
        mediaId: series.id,
        mediaTitle: series.title,
        role: "",
      });

      person.workIds.add(`series:${series.id}`);
    });
  });

  return [...peopleMap.values()]
    .map((person) => ({
      name: person.name,
      type: [...person.types].join("／"),
      entries: person.entries,

      roleCount:
        person.types.has("聲優")
          ? person.entries.filter((entry) => entry.role).length
          : null,

      workCount: person.workIds.size,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "zh-Hant"));
}

export function findPersonByName(people, name) {
  return people.find((person) => person.name === name) ?? null;
}
import { useEffect, useMemo, useRef, useState } from "react";

const ANIME_KEY = "my-media-archive-anime";
const MOVIE_KEY = "my-media-archive-movie";
const SERIES_KEY = "my-media-archive-series";
const MAX_SUGGESTIONS = 5;

function normalizeName(name = "") {
  return name.trim();
}

function loadList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function getKnownNames() {
  const names = new Set();

  loadList(ANIME_KEY).forEach((anime) => {
    (anime.characters ?? []).forEach((item) => {
      const name = normalizeName(item.voiceActor);
      if (name) names.add(name);
    });
  });

  loadList(MOVIE_KEY).forEach((movie) => {
    (movie.actors ?? []).forEach((actor) => {
      const name = normalizeName(actor);
      if (name) names.add(name);
    });
  });

  loadList(SERIES_KEY).forEach((series) => {
    (series.actors ?? []).forEach((actor) => {
      const name = normalizeName(actor);
      if (name) names.add(name);
    });
  });

  return [...names].sort((a, b) => a.localeCompare(b, "zh-Hant"));
}

function ActorInput({
  actors = [],
  onChange,
  onManualAdd,
  inputId = "actor-input",
}) {
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [knownNames, setKnownNames] = useState(() => getKnownNames());

  const selectedActors = useMemo(() => {
    const seen = new Set();

    return actors
      .map(normalizeName)
      .filter((name) => {
        if (!name) return false;
        const key = name.toLocaleLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }, [actors]);

  const normalizedQuery = query.trim().toLocaleLowerCase();

  const suggestions = useMemo(() => {
    if (!normalizedQuery) return [];

    const selectedSet = new Set(
      selectedActors.map((name) => name.toLocaleLowerCase()),
    );

    return knownNames
      .filter((name) => {
        const key = name.toLocaleLowerCase();
        return key.includes(normalizedQuery) && !selectedSet.has(key);
      })
      .slice(0, MAX_SUGGESTIONS);
  }, [knownNames, normalizedQuery, selectedActors]);

  const hasExactKnownMatch = knownNames.some(
    (name) => name.toLocaleLowerCase() === normalizedQuery,
  );

  const hasExactSelectedMatch = selectedActors.some(
    (name) => name.toLocaleLowerCase() === normalizedQuery,
  );

  useEffect(() => {
    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, []);

  function addActor(name, source = "suggestion") {
    const nextName = normalizeName(name);
    if (!nextName) return;

    const duplicate = selectedActors.some(
      (actor) => actor.toLocaleLowerCase() === nextName.toLocaleLowerCase(),
    );

    if (!duplicate) {
      onChange([...selectedActors, nextName]);

      if (source === "manual") {
        onManualAdd?.(nextName);
      }

      setKnownNames((current) => {
        const exists = current.some(
          (item) => item.toLocaleLowerCase() === nextName.toLocaleLowerCase(),
        );

        if (exists) return current;
        return [...current, nextName].sort((a, b) =>
          a.localeCompare(b, "zh-Hant"),
        );
      });
    }

    setQuery("");
    setIsOpen(false);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function removeActor(name) {
    onChange(selectedActors.filter((actor) => actor !== name));
  }

  function handleInputChange(event) {
    setQuery(event.target.value);
    setIsOpen(true);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setIsOpen(false);
      return;
    }

    if (event.key !== "Enter") return;

    event.preventDefault();

    if (suggestions.length > 0) {
      addActor(suggestions[0], "suggestion");
      return;
    }

    addActor(query, "manual");
  }

  const showCreateOption =
    Boolean(normalizedQuery) &&
    suggestions.length === 0 &&
    !hasExactKnownMatch &&
    !hasExactSelectedMatch;

  const showAlreadyAdded =
    Boolean(normalizedQuery) &&
    suggestions.length === 0 &&
    hasExactSelectedMatch;

  const showDropdown =
    isOpen &&
    Boolean(normalizedQuery) &&
    (suggestions.length > 0 || showCreateOption || showAlreadyAdded);

  return (
    <div className="actor-input" ref={rootRef}>
      {selectedActors.length > 0 && (
        <div className="actor-chip-list" aria-label="已加入主演">
          {selectedActors.map((actor) => (
            <span className="actor-chip" key={actor}>
              <span>{actor}</span>
              <button
                type="button"
                aria-label={`移除 ${actor}`}
                onClick={() => removeActor(actor)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="actor-search-wrap">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          autoComplete="off"
          placeholder="輸入主演姓名"
          value={query}
          aria-autocomplete="list"
          aria-expanded={Boolean(showDropdown)}
          aria-controls={`${inputId}-suggestions`}
          onFocus={() => setIsOpen(true)}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />

        {showDropdown && (
          <div
            className="actor-suggestions"
            id={`${inputId}-suggestions`}
            role="listbox"
          >
            {suggestions.map((name) => (
              <button
                type="button"
                role="option"
                className="actor-suggestion"
                key={name}
                onClick={() => addActor(name, "suggestion")}
              >
                {name}
              </button>
            ))}

            {showCreateOption && (
              <button
                type="button"
                className="actor-suggestion actor-create-option"
                onClick={() => addActor(query, "manual")}
              >
                ＋ 新增「{query.trim()}」
              </button>
            )}

            {showAlreadyAdded && (
              <div className="actor-suggestion actor-already-added">
                已加入「{query.trim()}」
              </div>
            )}
          </div>
        )}
      </div>

      <p className="actor-input-hint">
        輸入姓名後可點選建議；沒有資料時可直接新增。
      </p>
    </div>
  );
}

export default ActorInput;

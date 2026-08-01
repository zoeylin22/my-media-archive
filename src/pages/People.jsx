import { useState } from "react";
import BackButton from "../components/BackButton";
import PersonCard from "../components/PersonCard";

function People({ people, goHome, openPerson }) {
  const [searchText, setSearchText] = useState("");
  const keyword = searchText.trim().toLocaleLowerCase();

  const filteredPeople = people.filter((person) =>
    person.name.toLocaleLowerCase().includes(keyword),
  );

  return (
    <main className="page people-page">
      <BackButton onClick={goHome}>← 回首頁</BackButton>

      <h1>人物</h1>
      <p className="subtitle">
        {people.length === 0
          ? "尚未整理出人物資料"
          : `目前整理出 ${people.length} 位人物`}
      </p>

      <input
        type="search"
        className="people-search"
        placeholder="🔍 搜尋人物..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      {filteredPeople.length === 0 ? (
        <p className="empty-text">
          {keyword ? `找不到符合「${searchText.trim()}」的人物` : "尚未有人物資料"}
        </p>
      ) : (
        <section className="person-list" aria-label="人物列表">
          {filteredPeople.map((person) => (
            <PersonCard
              key={person.name}
              person={person}
              onClick={() => openPerson(person.name)}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default People;

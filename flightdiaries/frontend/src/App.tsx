import { useState, useEffect } from "react";
import type { DiaryEntry, NewDiaryEntry } from "./types";
import diaryService from "./diaryService";

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState("");
  const [visibility, setVisibility] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    diaryService.getAll().then((diaryEntries) => {
      setDiaries(diaryEntries);
    });
  }, []);

  const addNewDiaryEntry = (event: React.SyntheticEvent) => {
    event.preventDefault();
    const newDiary: NewDiaryEntry = {
      date,
      weather,
      visibility,
      comment,
    };
    diaryService.create(newDiary).then((returnedDiaryEntry) => {
      setDiaries(diaries.concat(returnedDiaryEntry));
    });
    setDate("");
  };

  return (
    <div>
      <h2>Dear Diary...</h2>
      <h3>Add new entry:</h3>
      <form onSubmit={addNewDiaryEntry}>
        Date:{" "}
        <input value={date} onChange={(event) => setDate(event.target.value)} />
        <br />
        Weather:{" "}
        <input
          value={weather}
          onChange={(event) => setWeather(event.target.value)}
        />
        <br />
        Visibility:{" "}
        <input
          value={visibility}
          onChange={(event) => setVisibility(event.target.value)}
        />
        <br />
        Comment:{" "}
        <input
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <br />
        <button type="submit">add new entry</button>
      </form>
      <h3>Diary entries:</h3>
      <ul>
        {diaries.map((diary) => (
          <li key={diary.id}>
            <h3>Date: {diary.date}</h3>
            Weather: {diary.weather}
            <br /> Visibility: {diary.visibility}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;

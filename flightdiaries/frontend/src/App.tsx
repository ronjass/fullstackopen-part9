import { useState, useEffect } from "react";
import type { DiaryEntry } from "./types";
import diaryService from "./diaryService";

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

  useEffect(() => {
    diaryService.getAll().then((diaryEntries) => {
      setDiaries(diaryEntries);
    });
  }, []);

  return (
    <div>
      <h2>Dear Diary...</h2>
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

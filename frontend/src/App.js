import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import { LanguageProvider } from "@/lib/i18n";
import Landing from "@/pages/Landing";
import Learn from "@/pages/Learn";
import LessonsList from "@/pages/Lessons";
import LessonView from "@/pages/Lesson";
import Vocab from "@/pages/Vocab";
import Flashcards from "@/pages/Flashcards";
import Reading from "@/pages/Reading";
import Writing from "@/pages/Writing";
import Listening from "@/pages/Listening";
import Grammar from "@/pages/Grammar";
import Exercises from "@/pages/Exercises";
import Exam from "@/pages/Exam";
import Dictionary from "@/pages/Dictionary";
import ImageQuiz from "@/pages/ImageQuiz";
import Study from "@/pages/Study";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="App">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/lessons" element={<LessonsList />} />
            <Route path="/lessons/:id" element={<LessonView />} />
            <Route path="/vocab" element={<Vocab />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/reading" element={<Reading />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/listening" element={<Listening />} />
            <Route path="/grammar" element={<Grammar />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/exam" element={<Exam />} />
            <Route path="/dictionary" element={<Dictionary />} />
            <Route path="/image-quiz" element={<ImageQuiz />} />
            <Route path="/study" element={<Study />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;

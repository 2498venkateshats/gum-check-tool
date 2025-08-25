
import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import PosterSection from "../component/poster";
import Form from "../component/form";
import QuestionAnswer from "../component/q&a-slides";
import Answer from "../component/answer";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PosterSection />} />
        <Route path="/form" element={<Form />} />
        <Route path="/quiz" element={<QuestionAnswer />} />
        <Route path="/result" element={<Answer />} />
      </Routes>
    </Router>
  );
};

export default App;
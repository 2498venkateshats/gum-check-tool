
import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import PosterSection from "../component/poster";
import Form from "../component/form";
import QuestionAnswer from "../component/DentalQuestionnaire";
import Answer from "../component/answer";
import GumExpert from "../component/gumExpert";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PosterSection />} />
        <Route path="/form" element={<Form />} />
        <Route path="/quiz" element={<QuestionAnswer />} />
        <Route path="/result" element={<Answer />} />
        <Route path="/expert" element={<GumExpert/>}/>
      </Routes>
    </Router>
  );
};

export default App;
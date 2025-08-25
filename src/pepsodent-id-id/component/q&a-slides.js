import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Answer from "./answer";
import "../styles/stylesheet.scss";
import { commonConfig } from "../configs/common";
import { campaignConfig } from "../configs/schema-q&a";

const QuestionAnswer = () => {
  const navigate = useNavigate();
  const questions = campaignConfig.qnaMasterData;
  const images = campaignConfig.qnaMasterData;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isAnswerView, setIsAnswerView] = useState(false);
  const [answerSequence, setAnswerSequence] = useState("");

  useEffect(() => {
    if (currentIndex === 0) {
      localStorage.setItem(
        commonConfig.localStorageConfigs.localCookieName,
        JSON.stringify({})
      );
      localStorage.setItem("questionandanswer", "");
      setSelectedAnswers({});
      setAnswerSequence("");
    } else {
      const storedAnswers =
        JSON.parse(
          localStorage.getItem(commonConfig.localStorageConfigs.localCookieName)
        ) || {};
      const storedSequence = localStorage.getItem("questionandanswer") || "";
      setSelectedAnswers(storedAnswers);
      setAnswerSequence(storedSequence);
    }
  }, [currentIndex]);

  const handleOptionSelect = (answerId, answerTitle) => {
    const firstLetter = answerTitle.charAt(0).toUpperCase();
    const newSequence = answerSequence + firstLetter;

    const newAnswers = {
      ...selectedAnswers,
      [questions[currentIndex].questionId]: answerId,
    };

    setSelectedAnswers(newAnswers);
    setAnswerSequence(newSequence);

    localStorage.setItem(
      commonConfig.localStorageConfigs.localCookieName,
      JSON.stringify(newAnswers)
    );
    localStorage.setItem("questionandanswer", newSequence);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigate("/result");
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setAnswerSequence("");
    localStorage.setItem(
      commonConfig.localStorageConfigs.localCookieName,
      JSON.stringify({})
    );
    localStorage.setItem("questionandanswer", "");
    navigate("/");
  };

  if (isAnswerView) {
    return <Answer onRestart={handleRestart} />;
  }

  return (
    <section className={isAnswerView ? "full-view" : ""}>
      <div className="qa-container">
        <div className="qa-view">
          <div>
            {/* <img 
              src={images[currentIndex].image} 
              alt={`Question ${currentIndex + 1}`} 
            /> */}
            <picture>
              <source
                srcSet={`${images[currentIndex].image}?im=Resize,width=1020,height=1080`}
                media="(min-width: 1024px)"
              />
              <source
                srcSet={`${images[currentIndex].image}?im=Resize,width=802,height=1426`}
                media="(max-width: 1023px)"
              />
              <img
                // src={`${images[currentIndex].image}?im=Resize,width=100%`}
                alt={`Question ${currentIndex + 1}`}
                // style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </picture>
          </div>
          <div>
            <h2>0{currentIndex + 1}</h2>
            <p>{questions[currentIndex].localeTitle}</p>
            <div className="options">
              {questions[currentIndex].answers.map((answer) => (
                <div key={answer.answerId}>
                  <label>
                    <input
                      type="radio"
                      dataAnswer={answer.dataAnswer}
                      name={`question-${currentIndex}`}
                      value={answer.answerId}
                      checked={
                        selectedAnswers[questions[currentIndex].questionId] ===
                        answer.answerId
                      }
                      onChange={() =>
                        handleOptionSelect(answer.answerId, answer.title)
                      }
                    />
                    {answer.localeTitle}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuestionAnswer;

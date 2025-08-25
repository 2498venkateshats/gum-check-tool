import React, { useState, useEffect } from "react";
import { campaignConfig } from "../configs/schema-q&a";
import { useNavigate } from "react-router-dom";
import "../styles/answer.scss";
import NavigatiobButton from "./navigatiobButton";

const DentalQuestionnaire = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showError, setShowError] = useState(false);

  const questionsData = campaignConfig.qnaMasterData;
  const totalQuestions = questionsData.length;

  //Assigning score to every option based on its preference
  const riskScoring = {
    1: {
      15: 2, // Smoke
      14: 1, // Pregnant
      1: 3, // Diabetes
      2: 0, // No symptoms
      0: 0, // Explicitly add a default 0 score
    },
    2: {
      3: 2, // Undergoing dental treatment
      4: 0, // Not undergoing treatment
      0: 0, // Default 0 score
    },
    3: {
      3: 2.1, // Over 50
      4: 0, // Not over 50
      0: 0, // Default 0 score
    },
    4: {
      3: 2, // Plaque or tartar
      4: 0, // No plaque
      0: 0, // Default 0 score
    },
    5: {
      9: 2.1, // Gingivitis
      10: 2.1, // Bleeding gums
      11: 3, // Gum recession
      12: 3, // Loose Teeth
      2: 0, // No symptoms
      0: 0, // Default 0 score
    },
  };

  // Reset quiz functionality when quiz starts
  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    navigate("/");
  };

  // Calculating the total risk score based on selected answers

  const calculateTotalRiskScore = () => {
    let totalScore = 0;

    Object.entries(selectedAnswers).forEach(([questionId, answerId]) => {
      // questions are both single choice and multiple choice
      const answerIds = Array.isArray(answerId) ? answerId : [answerId];

      answerIds.forEach((id) => {
        //converting question no to its score
        const numQuestionId = parseInt(questionId);
        const scoreForAnswer = riskScoring[numQuestionId]?.[id] || 0;
        totalScore += scoreForAnswer;
      });
    });

    return totalScore;
  };

  // Determine risk level based on score

  const assessRiskLevel = (score) => {
    if (score <= 2) return "Healthy Gums";
    if (score <= 4) return "Gingivitis";
    return "Advanced Gum Disease";
  };

  // Handle navigation to next question or results if no result selected show error or if completed all question navigate to result page
  const handleNext = () => {
    // Check if an answer is selected
    if (!canProceedToNext()) {
      setShowError(true);
      return;
    }

    setShowError(false);

    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Calculate results and navigate to results page
      const totalScore = calculateTotalRiskScore();
      const riskLevel = assessRiskLevel(totalScore);

      // Store results in localStorage
      localStorage.setItem(
        "questionandanswer",
        JSON.stringify({
          selectedAnswers,
          totalScore,
          riskLevel,
        })
      );

      navigate("/result");
    }
  };

  // Handle navigation to previous question
  const handlePrevious = () => {
    setShowError(false);
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else {
      resetQuiz();
    }
  };

  // Get current question data
  const currentQuestion = questionsData[currentQuestionIndex];

  // Handle selection for multiple choice questions
  const handleMultiChoiceSelection = (answerId) => {
    setShowError(false);
    const currentQuestionId = currentQuestion.questionId;

    setSelectedAnswers((prev) => {
      // Get current selections for this question
      let currentSelections = prev[currentQuestionId] || [];

      // Ensure current selection is an array

      if (!Array.isArray(currentSelections)) {
        currentSelections = [];
      }

      // Toggle selection status
      const isAlreadySelected = currentSelections.includes(answerId);
      const updatedSelections = isAlreadySelected
        ? currentSelections.filter((id) => id !== answerId)
        : [...currentSelections, answerId];

      return {
        ...prev,
        [currentQuestionId]: updatedSelections,
      };
    });
  };

  
  // Handle selection for single choice questions
  const handleSingleChoiceSelection = (answerId) => {
    setShowError(false);
    const currentQuestionId = currentQuestion.questionId;

    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionId]: answerId,
    }));
  };

  // Check if an answer is selected
  const isAnswerSelected = (answerId) => {
    const currentQuestionId = currentQuestion.questionId;
    const selectedForQuestion = selectedAnswers[currentQuestionId];

    // Multi-choice only for questions with images
    if (currentQuestion.answers.some((answer) => answer.image)) {
      return Array.isArray(selectedForQuestion)
        ? selectedForQuestion.includes(answerId)
        : false;
    }

    // Single choice for other questions
    return selectedForQuestion === answerId;
  };

  // Debug logging
  useEffect(() => {
    console.log("Current Selected Answers:", selectedAnswers);
    console.log("Current Total Score:", calculateTotalRiskScore());
  }, [selectedAnswers]);

  // Check if next button should be enabled
  const canProceedToNext = () => {
    const currentQuestionId = currentQuestion.questionId.toString();
    const hasAnswer = Object.keys(selectedAnswers).includes(currentQuestionId);

    // For multi-choice questions, ensure at least one option is selected
    if (hasAnswer && Array.isArray(selectedAnswers[currentQuestionId])) {
      return selectedAnswers[currentQuestionId].length > 0;
    }

    return hasAnswer;
  };
  const handleContainerClick = (event, answerId) => {
    if (event.target.type !== "radio") {
      handleSingleChoiceSelection(answerId);
    }
  };

  return (
    <>
      <div className="max-width-wrapper">
        {/* Progress Bar */}
        <div className="progress-bar">
          {[...Array(totalQuestions)].map((_, index) => (
            <div
              key={index}
              className={`step ${
                index <= currentQuestionIndex ? "filled" : ""
              }`}
            ></div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="cmp-container">
          {/* Question heading that is question title */}

          <div className="text-question ">
            <div className="cmp-text-question">
              <h2>{String(currentQuestionIndex + 1).padStart(2, "0")}</h2>
              <p>{currentQuestion.localeTitle}</p>
            </div>
          </div>

          {/* Question image if present or multiple image is there  */}
          <div className="max-width-wrapper-tabimage">
            {Array.isArray(currentQuestion.image) ? (
              <div className="tabimage image-multiple">
                {currentQuestion.image.map((imgSrc, index) => (
                  <div key={index} className="cmp-image">
                    <img
                      src={imgSrc}
                      className="cmp-image__image"
                      alt={currentQuestion.localeTitle}
                    />
                  </div>
                ))}
              </div>
            ) : (
              currentQuestion.image && (
                <div className="tabimage image-landscape">
                  <div className="cmp-image">
                    <img
                      src={currentQuestion.image}
                      className="cmp-image__image"
                      alt={currentQuestion.localeTitle}
                    />
                  </div>
                </div>
              )
            )}
          </div>

          {/* Multi-choice option with than load checkbox type */}
          <div className="max-width-wrapper-option">
            {currentQuestion.answers.some((answer) => answer.image) && (
              <div className="container checkbox-three-cards">
                <div className="cmp-container">
                  <ul className="cmp-list">
                    {currentQuestion.answers
                      .filter((answer) => answer.image)
                      .map((answer, index) => (
                        <li key={index} className="cmp-list__item">
                        <label htmlFor={`opt${index}`} className="cmp-list__label">
                          <div className="cmp-image">
                            <img
                              src={answer.image}
                              className="cmp-image__image"
                              alt={answer.localeTitle}
                            />
                          </div>
                          <div className="cmp-content">
                            <div className="cmp-checkbox">
                              <input
                                type="checkbox"
                                id={`opt${index}`}
                                name={answer.localeTitle}
                                value={answer.localeTitle}
                                checked={isAnswerSelected(answer.answerId)}
                                onChange={() => handleMultiChoiceSelection(answer.answerId)}
                              />
                              {answer.localeTitle}
                            </div>
                          </div>
                        </label>
                      </li>
                      
                      ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Single-choice option than load radio button */}

            {currentQuestion.answers.some((answer) => !answer.image) && (
              <div
                className={`container ${
                  currentQuestion.answers.filter((answer) => !answer.image)
                    .length === 2
                    ? "two-radio"
                    : "one-radio"
                }`}
              >
                <div className="cmp-container">
                  {currentQuestion.answers
                    .filter((answer) => !answer.image)
                    .map((answer, index) => (
                      <div
                        key={index}
                        onClick={(e) =>
                          handleContainerClick(e, answer.answerId)
                        }
                        style={{ cursor: "pointer" }}
                      >
                        <input
                          type="radio"
                          id={`radio-${answer.answerId}`}
                          name={`question_${currentQuestion.questionId}`}
                          value={answer.answerId}
                          checked={
                            selectedAnswers[currentQuestion.questionId] ===
                            answer.answerId
                          }
                          onChange={() =>
                            handleSingleChoiceSelection(answer.answerId)
                          }
                        />
                        <label htmlFor={`radio-${answer.answerId}`}>
                          {answer.localeTitle}
                        </label>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Error message when no selection is made */}
            {showError && (
              <div
                className="error-message"
                style={{ color: "red", marginTop: "10px", textAlign: "center" }}
              >
                Vui lòng chọn một câu trả lời để tiếp tục.
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Navigation buttons */}
      <div className="max-width-wrapper-option">
        <NavigatiobButton
          handlePrevious={handlePrevious}
          handleNext={handleNext}
          canGoNext={canProceedToNext()}
        />
      </div>
    </>
  );
};

export default DentalQuestionnaire;

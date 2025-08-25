import React, { useState , useEffect} from "react";
import "../styles/analysis.scss";
import { responseSchema } from "../configs/response-schema";
import NavigatiobButton from "./navigatiobButton";
import { useNavigate } from "react-router-dom";
const Answer = () => {
    const navigate = useNavigate();
  // Retrieve stored data from localStorage
  const storedData = JSON.parse(
    localStorage.getItem("questionandanswer") || "{}"
  );

  const [showDescription, setShowDescription] = useState(false);
  // Get the answers and risk level
  const {
    selectedAnswers = {},
    totalScore = 0,
    riskLevel = "Healthy Gums",
  } = storedData;

  // Helper function to check if an answer is selected
  const hasSelectedAnswer = (questionKey, answerValue) => {
    const answer = selectedAnswers[questionKey];

    // answer is multiple choice
    if (Array.isArray(answer)) {
      return answer.includes(answerValue);
    }

    // Otherwise, do a direct comparison
    return answer === answerValue;
  };

  // Extract key answers from selectedAnswers
  const userConditions = {
    isOver50: hasSelectedAnswer("3", 3),
    hasDiabetes: hasSelectedAnswer("1", 1),
    isSmoking: hasSelectedAnswer("1", 15),
    isPregnant: hasSelectedAnswer("1", 14),
    hasPlaque: hasSelectedAnswer("4", 3),
    hasDentalWork: hasSelectedAnswer("2", 3),
    hasGumInflammation: hasSelectedAnswer("5", 9),
    hasGumBleeding: hasSelectedAnswer("5", 10),
    hasGumRecession: hasSelectedAnswer("5", 11),
    hasShakyTooth: hasSelectedAnswer("5", 12),
  };

  useEffect(() => {
    console.log("hasDiabetes:", userConditions.hasDiabetes);
    console.log("hasDentalWork:", userConditions.hasDentalWork);
    
    // You can also log all conditions if needed
    console.log("All user conditions:", userConditions);
  }, []);
  // Function to check if a response matches user conditions
  const checkConditionMatch = (conditions) => {
    // Handle 'or' condition groups
    if (conditions.or) {
      const orResult = conditions.or.some(
        (condition) => userConditions[condition]
      );
      if (!orResult) return false;

      // Remove 'or' from conditions to check remaining conditions
      const { or, ...remainingConditions } = conditions;
      conditions = remainingConditions;
    }

    // Check all remaining conditions
    for (const [key, value] of Object.entries(conditions)) {
      if (userConditions[key] !== value) {
        return false;
      }
    }

    return true;
  };

  // Find the first matching response
  const getResponseContent = () => {
    // Sort responses by the number of conditions (descending order)
    const sortedResponses = [...responseSchema.responses].sort(
      (a, b) => Object.keys(b.conditions).length - Object.keys(a.conditions).length
    );
  
    for (const response of sortedResponses) {
      if (checkConditionMatch(response.conditions)) {
        return response;
      }
    }
  
    // Return default response (last in the array)
    return responseSchema.responses[responseSchema.responses.length - 1];
  };
  

  const handlePrevious = () => {
    // need logic here
    if (showDescription) {
      setShowDescription(false);
    }
    else{
      navigate("/quiz");
    }
  };

  const handleNext = () => {
    // need logic here for next part
    if (!showDescription) {
      setShowDescription(true);
    }
    else{
      navigate("/expert");
    }
  };

  // Get content based on conditions
  const content = getResponseContent();

  // Get risk level based on the content title
  const displayRiskLevel = responseSchema.getRiskLevel(content.title);

  return (
    <div className="max-width-wrapper-analysis">
      <div className="container answerView">
        <div className="cmp-container">
          <div className="text heading-v2">
            <div className="cmp-text">
              <h2>ANALYSIS</h2>
            </div>
          </div>
          {!showDescription ? (
            <>
          <div className="resultView">
            <p
              className={displayRiskLevel === "Healthy Gums" ? "highlight" : ""}
            >
             Nướu khỏe mạnh
            </p>
            <p className={displayRiskLevel === "Gingivitis" ? "highlight" : ""}>
            Viêm nướu
            </p>
            <p
              className={
                displayRiskLevel === "Advanced Gum Disease" ? "highlight" : ""
              }
            >
              Bệnh nướu răng nghiêm trọng 
            </p>
          </div>
          <div className="resultButton">
          <NavigatiobButton
            handlePrevious={handlePrevious}
            handleNext={handleNext}
          />
          </div>
          </>
            ):(
            <>
          <div className="descriptionView">
            <h2 className="highlight1">{content.localTitle}</h2>
            <div className="detailed-desciption">
              <h2>{content.analysisheadline}</h2>
              <p>{content.localDescription}</p>
            </div>
          </div>
          <div className="descriptionButton">
           <NavigatiobButton
           handlePrevious={handlePrevious}
           handleNext={handleNext}
         />
         </div>
         </>
            )}
        </div>
      </div>
    </div>
  );
};

export default Answer;

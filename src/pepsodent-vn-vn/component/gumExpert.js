import React, {useState} from "react";
import NavigatiobButton from "./navigatiobButton";
import "../styles/expert.scss"
import { useNavigate } from "react-router-dom";
const GumExpert = () => {
      const navigate = useNavigate();
       const [showQuiet, setShowQuiet] = useState(false);
  const handlePrevious = () => {
    navigate("/result");
  };

  const handleNext = () => {
    // need logic here for next part
    setShowQuiet(true);
  };
const handleQuiet = () => {
  window.location.assign("/pepsodent-expert.html")
  }

  return (
    <>
      <div className="max-width-wrapper-analysis">
        <div className="experLogo">
      <img src="https://assets.unileversolutions.com/v1/136784836.jpg" alt="expertLogo"/>
        </div>
        {!showQuiet ? (
          <>
       <div>
       <div className="expertContent">
        <p>KIỂM CHỨNG 100%</p>
        <img src="https://assets.unileversolutions.com/v1/136784837.jpg" alt="pepsodentImage"/>
       </div>
      <NavigatiobButton
        handlePrevious={handlePrevious}
        handleNext={handleNext}
      />
      
      </div></>):(
        <div className="quietContent">
        <h2>Tư vấn nha <br/>khoa miễn ph</h2>
        <button className="cmp-button" onClick={handleQuiet}>QUÉT</button>
        </div>
         )}
      </div>
     

    </>
  );
};

export default GumExpert;

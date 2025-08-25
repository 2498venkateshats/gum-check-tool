import React from 'react'
import "../styles/answer.scss";
const NavigatiobButton = ({handlePrevious,handleNext}) => {
  return (
    <div className="container button-group">
        <div className="cmp-container">
          <div className="button button-grey">
            <a className="cmp-button" href="#" onClick={(e) => { e.preventDefault(); handlePrevious(); }}>
              <span className="cmp-button__text">Về trước</span>
            </a>
          </div>
          <div className="button button-blue">
            <a className="cmp-button" href="#" onClick={(e) => { e.preventDefault(); handleNext(); }}>
              <span className="cmp-button__text">Kế tiếp</span>
            </a>
          </div>
        </div>
      </div>
  )
}

export default NavigatiobButton;
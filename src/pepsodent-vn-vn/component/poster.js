import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/stylesheet.scss";
import { campaignConfig } from "../configs/schema-q&a";

const PosterSection = () => {
  const navigate = useNavigate();
  const [showOverlay, setShowOverlay] = useState(false);
  const [currentView, setCurrentView] = useState(1);

  const posterData = campaignConfig.posterData;

  const handleQuizStart = () => {
    setShowOverlay(true);
    setCurrentView(1);
  };

  useEffect(() => {
    let timer;

    if (showOverlay) {
      if (currentView === 1) {
        timer = setTimeout(() => {
          setCurrentView(2);
        }, 2000);
      } else if (currentView === 2) {
        timer = setTimeout(() => {
          navigate("/quiz");
        }, 2000);
      }
    }

    return () => clearTimeout(timer);
  }, [showOverlay, currentView, navigate]);

  return (
    <section aria-hidden="false">
      <div className=" poster-teaser">
        {/* <div className="logoImage">
          <img src="https://assets.unileversolutions.com/v1/130739593.png?im=AspectCrop=(400,144);Resize=(400,144)"></img>
        </div> */}
        <div className="cmp-teaser">
          <div className="cmp-teaser__image">
            {/* <img src='https://assets.unileversolutions.com/v1/132529888.jpg'></img> */}
            <picture>
              <source
                srcSet="https://assets.unileversolutions.com/v1/133352422.jpg?im=Resize,width=1920,height=1080"
                media="(min-width: 1024px)"
              />
              <source
                srcSet="https://assets.unileversolutions.com/v1/133352422.jpg?im=Resize,width=1280,height=720"
                media="(min-width: 768px) and (max-width: 1023px)"
              />
              <source
                srcSet="https://assets.unileversolutions.com/v1/133352422.jpg?im=Resize,width=768,height=1024"
                media="(max-width: 767px)"
              />
              <img
                // src="https://assets.unileversolutions.com/v1/133352422.jpg?im=Resize,width=100%"
                alt="posterImage"
              />
            </picture>
          </div>
          <div className="cmp-teaser__content">
            <h1 className="cmp-teaser__title">
              {posterData.posterTextHeading}
            </h1>
            <div className="cmp-teaser__description">
              <p>{posterData.posterTextContent}</p>
            </div>
            <div className="cmp-teaser__action-container">
              <button
                className="cmp-teaser__action-link"
                onClick={handleQuizStart}
              >
                {posterData.posterTextQuizButton}
                <span className="sr-only">
                  {posterData.posterTextQuizButton}
                </span>
              </button>
            </div>
            <div className="cmp-teaser__disclaimer-container">
              <p>{posterData.posterTextDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>

      {showOverlay && (
        <div
          className="overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            zIndex: 999,
            backgroundColor: currentView === 1 ? "white" : "white",
            backgroundImage: currentView === 1 ? "" : "",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        >
          <div className="overlay-text">
            {currentView === 1 ? (
              <div className="firstView">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <div className="firstViewMobile">
                    <p>64% người Việt</p>
                    <br />
                    <p>Nam bị bệnh</p>
                    <br />
                    <p>nướu răng</p>
                    <br />
                    <p className="pinkText">Bạn có phải là</p>
                    <br />
                    <p className="pinkText">một trong số họ?</p>
                  </div>
                  <div className="firstViewDesktop">
                    <p>64% người Việt</p>
                    <br />
                    <p>Nam bị bệnh nướu răng.</p>
                    <br />
                    <p className="pinkText">Bạn có phải là một trong số họ?</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="first">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <div className="secondView">
                    <p>Viêm nướu là một dạng</p>
                    <br />
                    <p>viêm phát triển do phản</p>
                    <br />
                    <p>ứng với mảng bám tích tụ</p>
                    <br />
                    <p>trên răng.</p>
                    <br />
                    <p className="darkBlue">Nếu để bệnh tiến triển</p>
                    <br />
                    <p className="darkBlue">có thể dẫn đến mất răng.</p>
                  </div>
                  <div className="secondViewDesktop">
                    <p>Viêm nướu là một dạng viêm phát triển do phản</p>
                    <br />
                    <p>ứng với mảng bám tích tụ trên răng.</p>
                    <br />
                    <p className="darkBlue">Nếu để bệnh tiến triển</p>
                    <br />
                    <p className="darkBlue">có thể dẫn đến mất răng.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default PosterSection;

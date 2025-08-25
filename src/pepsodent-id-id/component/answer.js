import React, { useState } from "react";
import "../styles/stylesheet.scss";

const Answer = () => {
  const storedData = localStorage.getItem("questionandanswer");

  const healthy_gum = "Gusi Sehat";
  const adv_gum_dis = "Radang Gusi Parah";
  const mod_gingi = "Radang Gusi Sedang ";
  const mild_gingi = "Radang Gusi Ringan";

  const handleClick = () => {
    window.location.href =
      "https://shop-id-pepsodent.com/Pepsodent-Gum-Expert-2024";
  };

  const handleClickR = () => {
    window.location.href =
      "https://www.tanyapepsodent.com/misi-kami/baik-untuk-masyarakat/pepsodent-halodoc.html";
  };

  const resultMap = new Map([
    ["YNNN", mild_gingi],
    ["NYNN", mod_gingi],
    ["NNNY", adv_gum_dis],
    ["NNYN", mild_gingi],
    ["YYNN", adv_gum_dis],
    ["YNYN", mod_gingi],
    ["NYYN", mod_gingi],
    ["YYYY", adv_gum_dis],
    ["NNYY", adv_gum_dis],
    ["YNNY", adv_gum_dis],
    ["NYNY", adv_gum_dis],
    ["NYYY", adv_gum_dis],
    ["YYNY", adv_gum_dis],
    ["YNYY", adv_gum_dis],
    ["NNNN", healthy_gum],
    ["YYYN", adv_gum_dis],
  ]);

  const answer = resultMap.get(storedData) || "Unknown condition";

  const descriptions = {
    [healthy_gum]: (
      <div className="description">
        <p className="descriptionText1">Gusimu merekat dengan baik pada gigi</p>
        <p className="descriptionText2">
          Gunakan Pepsodent gumexpert untk melindungi gusi dan menjaga gusi
          rekat baik pada gigi
        </p>
        <p className="descriptionText3">
          Bersihkan sela-sela gigi dengan benang gigi atau sikat interdental.
        </p>
      </div>
    ),
    [mild_gingi]: (
      <div className="description">
        <p className="descriptionText1">Kerekatan gudimu berisiko.</p>
        <p className="descriptionText2">
          Gunakan Pepsodent gumexpert untuk mencegah radang gusi.
        </p>
        <p className="descriptionText3">
          Sikat gigi dua kali sehari selama 2 menit. Bersihjan sela-sela gigi
          dengan benang gigi atau sikat interdental.
        </p>
      </div>
    ),
    [mod_gingi]: (
      <div className="description">
        <p className="descriptionText1">Kesehatan gusimu bisa terganggu.</p>
        <p className="descriptionText2">
          Kunjungi dokter gigi untuk konsultasi dan membersihkan gigi setiap 6
          bulan sekali.
        </p>
        <p className="descriptionText3">
          Ganti pasta gigimu dengan <span className="span1">Pepsodent</span>{" "}
          <span className="span2">gum</span>
          <span className="span1">expert.</span>
        </p>
      </div>
    ),
    [adv_gum_dis]: (
      <div className="description">
        <p className="descriptionText1">Gusimu butuh penanganan segera.</p>
        <p className="descriptionText2">
          Segera kunjungi dokter gigi untuk mendapat tindakan professional.
        </p>
        <p className="descriptionText3">
          Ganti pasta gigimu ke <span className="span1">Pepsodent</span>{" "}
          <span className="span2">gum</span>
          <span className="span1">expert.</span>
        </p>
      </div>
    ),
  };

  const [showDescription, setShowDescription] = useState(false);
  const [showResultPage, setShowResultPage] = useState(false);

  const handleNext = () => {
    if (!showDescription) {
      setShowDescription(true);
    } else {
      setShowResultPage(true);
    }
  };

  return (
    <div className="answerView">
      {/* Show description or result page */}
      {!showResultPage ? (
        <>
          <h1>ANALISIS</h1>
          <section>
            {!showDescription ? (
              <div className="resultView">
                <p className={answer === healthy_gum ? "highlight" : ""}>
                  {healthy_gum}
                </p>
                <p className={answer === mild_gingi ? "highlight" : ""}>
                  {mild_gingi}
                </p>
                <p className={answer === mod_gingi ? "highlight" : ""}>
                  {mod_gingi}
                </p>
                <p className={answer === adv_gum_dis ? "highlight" : ""}>
                  {adv_gum_dis}
                </p>
              </div>
            ) : (
              <div className="descriptionView">
                <p className={answer === healthy_gum ? "highlight1" : "hide"}>
                  {healthy_gum}
                </p>
                <p className={answer === mild_gingi ? "highlight1" : "hide"}>
                  {mild_gingi}
                </p>
                <p className={answer === mod_gingi ? "highlight1" : "hide"}>
                  {mod_gingi}
                </p>
                <p className={answer === adv_gum_dis ? "highlight1" : "hide"}>
                  {adv_gum_dis}
                </p>
                <p> {descriptions[answer]}</p>
                <p className="descriptionText4">
                  Alat analisa kesehatan gusi dan isinya bertujuan untuk
                  meningkatkan kesadaran tentang masalah kesehatan gusi. Jika
                  Anda memiliki keluhan yang berkaitan dengan kesehatan gusi dan
                  gigi, segera konsultasi ke dokter gigi.
                </p>
              </div>
            )}
          </section>
          <div className="answerButton">
            <button onClick={handleNext}>
              {showDescription ? "LANJUT" : "LANJUT"}
            </button>
          </div>
        </>
      ) : (
        <>
          <section className="resultPageView">
            <div className="resDes">
              <div>
                <h2>100% TERBUKTI</h2>
                <p>Jaga gusi rekat baik pada gigi</p>
              </div>
              <div>
                <div className="pepsodentImgMobile">
                  <picture>
                    <source
                      srcSet="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=2135,height=2365"
                      media="(min-width: 1024px)"
                    />
                    <source
                      srcSet="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=2135,height=2365"
                      media="(min-width: 768px) and (max-width: 1023px)"
                    />
                    <source
                      srcSet="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=2135,height=2365"
                      media="(max-width: 767px)"
                    />
                    <img
                      // src="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=129,height=143"
                      alt="productImage"
                    />
                  </picture>
                </div>

                <div className="twoButtons">
                  <p className="Untuk">Untuk konsultasi gigi gratis</p>
                  <button onClick={handleClick}>BELI SEKARANG</button>
                  <button onClick={handleClickR}>KONSULTASI SEKARANG</button>
                </div>
              </div>
            </div>
            <div>
              <div className="logoImage">
                <img src="https://assets.unileversolutions.com/v1/130739593.png?im=AspectCrop=(400,144);Resize=(300,144)"></img>
              </div>
              <div className="pepsodentImg">
                <picture>
                  <source
                    srcSet="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=750,height=800"
                    media="(min-width: 1024px)"
                  />
                  <source
                    srcSet="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=2135,height=2365"
                    media="(min-width: 768px) and (max-width: 1023px)"
                  />
                  <source
                    srcSet="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=2135,height=2365"
                    media="(max-width: 767px)"
                  />
                  <img
                    // src="https://assets.unileversolutions.com/v1/133352311.jpg?im=Resize,width=129,height=143"
                    alt="productImage"
                  />
                </picture>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Answer;

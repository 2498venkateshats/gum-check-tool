import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/stylesheet.scss";
import { commonConfig } from "../configs/common";
import { campaignConfig } from "../configs/schema-q&a";
const formQna = campaignConfig.formQnq;
const apiKey = commonConfig.gigyaConfigs.xApiKey;
const formBodyPayload = commonConfig.gigyaConfigs.formDefaultConfigs;
const gigyaEndpoint = commonConfig.gigyaConfigs.saveEndpoint;
const Form = () => {
  const navigate = useNavigate();
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [termsChecked, setTermsChecked] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    validateForm();
  }, [gender, age, name, email, termsChecked]);

  const validateForm = () => {
    const formErrors = {};
    if (!email) {
      formErrors.email = "";
    } else if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(email)) {
      formErrors.email = "silakan isi alamat email.";
    }

    setErrors(formErrors);
    setIsFormValid(
      name &&
        email &&
        gender &&
        age &&
        termsChecked &&
        Object.keys(formErrors).length === 0
    );
  };

  const handleCheckboxChange = (e) => {
    setTermsChecked(e.target.checked);
  };

  const handleGenderSelect = (selectedGender) => {
    setGender(selectedGender);
  };

  const handleAgeSelect = (selectedAge) => {
    setAge(selectedAge);
  };

  const headers = {
    "Content-Type": "application/json",
    "x-api-key": apiKey,
  };

  const handleSkip = () => {
    navigate("/quiz");
  };

  const handleNext = async (e) => {
    e.preventDefault();
    if (isFormValid) {
      try {
        const ageQuestion = formQna.find((q) => q.questionId === 1251);
        const selectedAnswer = ageQuestion.answers.find(
          (ans) => ans.title === age
        );

        const payload = {
          ...formBodyPayload,
          profile: {
            ...formBodyPayload.profile,
            consumerIdentity: {
              ...formBodyPayload.consumerIdentity,
              firstName: name.split(" ")[0] || "",
              gender: gender.charAt(0).toUpperCase(),
            },
            contactDetail: {
              ...formBodyPayload.contactDetail,
              email,
            },
            questionAndAnswers: [
              {
                questionId: ageQuestion.questionId,
                questionText: ageQuestion.title,
                answerId: [selectedAnswer.answerId],
              },
            ],
          },
        };

        await axios.post(gigyaEndpoint, payload, { headers });

        navigate("/quiz");
      } catch (error) {
        console.error("Error sending data:", error);
      }
    }
  };

  return (
    <section className="formContainer">
      <h1>Xin chào mừng bạn,</h1>
      <form className="formAction">
        <article className="form-bgimage">
          <div className="formsection">
            <div className="inputstyle">
              <input
                autoComplete="off"
                type="text"
                name="name"
                placeholder="Vui lòng nhập tên của bạn"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="inputstyle">
              <input
                autoComplete="off"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email của bạn"
                required
              />
              <div className={`error-text ${errors.email ? "visible" : ""}`}>
                {errors.email}
              </div>
            </div>
            <div className="question-container">
              <div>
            <div className="gender-container ">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={gender === "Male"}
                  onChange={() => handleGenderSelect("Male")}
                />
             <span>NAM</span> 
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={gender === "Female"}
                  onChange={() => handleGenderSelect("Female")}
                />
               <span>NỮ</span> 
              </label>
            </div>
            <div className="age-container">
              {formQna[0].answers.map((answer) => (
                <label key={answer.answerId}>
                  <input
                    type="radio"
                    name="age"
                    value={answer.title}
                    checked={age === answer.title}
                    onChange={() => handleAgeSelect(answer.title)}
                  />
                  <span>{answer.title}</span>
                </label>
              ))}
            </div>
            </div>
            <div className="input-checkbox">
              <p>
                <input
                  type="checkbox"
                  id="conditions"
                  checked={termsChecked}
                  onChange={handleCheckboxChange}
                  required
                />
                <label htmlFor="conditions">
                  <p>Tôi muốn nhận thông tin thú vị từ P/S và các thương hiệu Unilever khác qua email, WhatsApp, tin nhắn và quảng cáo trực tuyến phù hợp với sở thích của tôi</p>
                  <p className="margin-top">Vui lòng xem lại Thông báo về quyền riêng tư và Thông báo cookie của chúng tôi để tìm hiểu cách chúng tôi sử dụng dữ liệu của bạn</p>
                  <p className="margin-top">Tôi xác nhận rằng tôi trên 18 tuổi.</p>

                </label>

              </p>
            </div>
          </div>
          
          </div>
        </article>
        <div className="button-link">
          <button type="button" onClick={handleSkip} className="next-button">
          BỎ QUA
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!isFormValid}
            className={!isFormValid ? "next-button" : "next-button"}
          >
           TIẾP TỤC
          </button>
        </div>
      </form>
    </section>
  );
};

export default Form;

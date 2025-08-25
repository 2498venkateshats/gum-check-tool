export const commonConfig = {
  gigyaConfigs: {
    retrieveEndpoint: "https://forms-eu.unileversolutions.com/v3/profile/retrieve/v2",
    saveEndpoint: "https://forms-sg.unileversolutions.com/v3",
    xApiKey: "17ffdee4-2535-4bd4-b41f-0516bb9e310e",
    formDefaultConfigs: {
      profile: {
        header: {
          "isoLanguage": "ID",
          "isoCountry": "ID",
          "brandCode": "BH0370",
          "campaignId": "PN006656",
          "origin": "https://forms-widget.unileversolutions.com",
          "formType": "signUp",
          "entity": "PRM2.6"
      },
      optInStatus: {
        "legalAgeConsent": true,
        "unileverEmailConsent": true,
      },
      "questionAndAnswers": [
        {
            questionId: 1251,
            title: "What is your age range?",
            answerId: [
            ]
        },
    ]
    }
    }
  },

  localStorageConfigs: {
    localCookieName: "gum-health-campaign",
  }
 
};
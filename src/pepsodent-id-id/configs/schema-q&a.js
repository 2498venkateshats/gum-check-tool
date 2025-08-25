export const campaignConfig = {
    campaignID: "PN002276",
    brandCode: "BFA077",
    isoLanguage: "NL",
    isoCountry: "NL",
    posterData: {
        posterImageAssetUrl: "",
        posterImageId: "58159392",
        posterImageFormat: "jpg",
        posterImageAlt: "social-table",
        posterTextHeading: "CEK KONDISI KESEHATAN GIGIMU SEKARANG",
        posterTextQuizButton: "MULAI",
        posterTextDisclaimer: "Dirancang oleh Dental Expert",
    },
   
    qnaMasterData: [
        {
            image:"https://assets.unileversolutions.com/v1/133102705.jpg",
            questionId: 1244,
            title: "Do you see blood whilst brushing or biting into hard foods",
            questionType: "singleChoice",
            localeQuestionId: 90002626,
            localeTitle: "Apakah gusimu berdarah saat menyikat gigi atu menggigit makanan yang keras?",
            answers: [
                {
                    answerId: 1402,
                    title: "YES",
                    localeAnswerId: 90002651,
                    localeTitle: "YA"
                },
                {
                    answerId: 1326,
                    title: "NO",
                    localeAnswerId: 90001869,
                    localeTitle: "TIDAK"
                },
               
            ]
        },
        {
            image:"https://assets.unileversolutions.com/v1/133102704.jpg",
            questionId: 4022,
            title: "Do you have receding gums and spaces between your teeth?",
            questionType: "singleChoice",
            localeQuestionId: 90002627,
            localeTitle: "Apakah kamu mengalami penurunan gusi yang menyebabkan anda ruang di antara gigimu?",
            answers: [
                {
                    answerId: 1402,
                    title: "YES",
                    localeAnswerId: 90002651,
                    localeTitle: "YA"
                },
                {
                    answerId: 1326,
                    title: "NO",
                    localeAnswerId: 90001869,
                    localeTitle: "TIDAK"
                },
               
            ]
        },
        {
            image:"https://assets.unileversolutions.com/v1/133102706.jpg",
            questionId: 4023,
            title: "Do you smoke?",
            questionType: "singleChoice",
            localeQuestionId: 90002628,
            localeTitle: "Apakah kamu merokok?",
            answers: [
                {
                    answerId: 1402,
                    title: "YES",
                    localeAnswerId: 90002651,
                    localeTitle: "YA"
                },
                {
                    answerId: 1326,
                    title: "NO",
                    localeAnswerId: 90001869,
                    localeTitle: "TIDAK"
                },
            ]
        },
        {
            image:"https://assets.unileversolutions.com/v1/133102716.jpg",
            questionId: 4085,
            title: "Do any of your teeth feel loose?",
            questionType: "multiChoice",
            localeQuestionId: 90002629,
            localeTitle: "Apakah kamu merasa salah satu gigimu goyang?",
            answers: [
                {
                    answerId: 1402,
                    title: "YES",
                    localeAnswerId: 90002651,
                    localeTitle: "YA"
                },
                {
                    answerId: 1326,
                    title: "NO",
                    localeAnswerId: 90001869,
                    localeTitle: "TIDAK",
                    dataAnswer: "NO"
                },
            ]
        }
    ]
,
    formQnq: [
        {
            questionId: 1251,
            title: "What is your age range?",
            localeQuestionId: 90002942,
            localeTitle: "Berapa kisaran usia Anda?",
            answers: [
              {
               answerId: 8650,
               title: "<30",
               localeAnswerId: 90006219,
               localeTitle: "19-25 tahun"
              },
              {
               answerId: 8652,
               title: "30-50",
               localeTitle: "36-45 tahun" 
              },
              {
                answerId: 8653,
                title: ">50",
                localeAnswerId: 90006221,
                localeTitle: "55-64 tahun"
              }

            ],
            "answerText": "",

        }
    ]
} 
// src/configs/response-schema.js

export const responseSchema = {
    responses: [
      {
        // Smoking + Diabetes
        conditions: {
          isSmoking: true,
          hasDiabetes: true,
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If you are suffering from diabetes and you are a smoker, you may be at greater risk of gingivitis progressing to advanced gum disease. You need to take extra care in making sure that your gums are healthy and clean plaque thoroughly. Visit your dentist for expert advice. Switch your toothpaste to P/S gum expert.",
        localDescription:"Nếu bạn bị tiểu đường và hút thuốc, bạn có thể có nguy cơ cao bị viêm nướu tiến triển thành bệnh nướu răng nặng hơn. Bạn cần phải hết sức cẩn thận để đảm bảo nướu răng khỏe mạnh và làm sạch mảng bám kỹ lưỡng. Hãy đến gặp nha sĩ để được tư vấn chuyên môn. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Smoking + Receding gums or dental work
        conditions: {
          isSmoking: true,
          or: ['hasGumRecession', 'hasDentalWork']
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "Receding gums can signal gum disease, which damages gum tissue and bone. As it progresses, gums pull away from teeth. Please consult a dentist for appropriate treatment. Switch your toothpaste to P/S gum expert.",
        localDescription:"Nướu tụt có thể báo hiệu bệnh nướu răng, gây tổn thương mô nướu và xương. Khi bệnh tiến triển, nướu răng sẽ tách khỏi răng. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị thích hợp. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Just smoking
        conditions: {
          isSmoking: true
        },
        title: "Gingivitis",
        localTitle:"Viêm nướu",
        analysisheadline:"Nướu của bạn đang gặp nguy cơ viêm nướu.",
        description: "Smokers have twice the risk of gingivitis. Smoking weakens the immune system, making it harder to fight gum infections, especially with plaque buildup. Switch to P/S Gumexpert and visit your dentist regularly.",
        localDescription:"Người hút thuốc có nguy cơ mắc bệnh viêm nướu cao gấp đôi. Hút thuốc gây suy yếu hệ thống miễn dịch, khiến việc chống lại tình trạng nhiễm trùng nướu trở nên khó khăn hơn, đặc biệt là khi có mảng bám tích tụ. Hãy chải răng hai lần mỗi ngày với P/S Chuyên gia Chăm sóc nướu và đi khám nha sĩ thường xuyên."
      },
      {
        // Pregnant
        conditions: {
          isPregnant: true,
          hasDiabetes: true,
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If you are pregnant or Advanced Gum Disease : You are at risk of advanced gum disease and you are suffering from diabetes  you  need to take extra care in  making sure that your gums are healthy  and  clean plaque thoroughly. Visit your dentist  for expert advice. Switch your toothpaste to P/S gum expert.",
        localDescription: "Nếu bạn đang mang thai hoặc Bệnh nướu răng tiến triển: Bạn có nguy cơ mắc bệnh nướu răng tiến triển và bạn đang bị tiểu đường, bạn cần phải hết sức cẩn thận để đảm bảo nướu răng của bạn khỏe mạnh và làm sạch mảng bám kỹ lưỡng. Hãy đến gặp nha sĩ để được tư vấn chuyên môn. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Pregnant
        conditions: {
          isPregnant: true,    
        },
        title: "Gingivitis",
        localTitle:"Viêm nướu",
        analysisheadline:"Nướu của bạn đang gặp nguy cơ viêm nướu.",
        description: "If you are pregnant or postpartum, pay special attention to your gums. Hormonal changes can cause gum soreness and bleeding, which can worsen if dental plaque on your gumline isn't thoroughly removed. Switch to P/S gumexpert toothpaste to prevent gingivitis.",
        localDescription:"Nếu bạn đang mang thai hoặc trong giai đoạn sau sinh, hãy chú ý nhiều hơn đến nướu của bạn. Những thay đổi về hormone dễ gây ra đau nhức và chảy máu, tình trạng này có thể trở nên tồi tệ hơn nếu mảng bám trên đường viền nướu của bạn không được loại bỏ hoàn toàn."
      },
      {
        // 50+ with gum recession/shaky tooth
        conditions: {
          isOver50: true,
          or: ['hasGumRecession', 'hasShakyTooth']
        },
        title: "Advanced gum disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If you are 50 years and older and have gum recession / shaky teeth then your gums need extra attention. If plaque is left to accumulate, the gingivitis can progress to advanced gum disease; this can affect the bone supporting the teeth, causing shaky teeth. Please consult your dentist for appropriate treatment. Switch your toothpaste to P/S gumexpert.",
        localDescription:"Nếu bạn từ 50 tuổi trở lên và bị tụt nướu/răng lung lay thì nướu của bạn cần được chăm sóc đặc biệt. Nếu mảng bám tích tụ, viêm nướu có thể tiến triển thành bệnh nướu răng nặng; điều này có thể ảnh hưởng đến xương hỗ trợ răng, gây ra tình trạng răng lung lay. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị phù hợp. Đổi kem đánh răng của bạn sang P/S gumexpert."
      },
      {
        // 50+ with diabetes
        conditions: {
          isOver50: true,
          hasDiabetes: true
        },
        title: "Advanced gum disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If you are 50 years and older and suffer from diabetes then your gums need extra attention. If plaque is left to accumulate, the gingivitis may progress to advanced gum disease that can affect the bone supporting your teeth, causing shaky teeth. Please consult your dentist for appropriate treatment. Switch your toothpaste to P/S gumexpert.",
        localDescription:"Nếu bạn từ 50 tuổi trở lên và bị tiểu đường thì nướu của bạn cần được chăm sóc đặc biệt. Nếu mảng bám tích tụ, viêm nướu có thể tiến triển thành bệnh nướu răng nặng hơn, ảnh hưởng đến xương hỗ trợ răng, gây ra tình trạng răng lung lay. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị phù hợp. Đổi kem đánh răng sang P/S gumexpert."
      },
      {
        // Just 50+
        conditions: {
          isOver50: true
        },
        title: "Gingivitis",
        localTitle:"Viêm nướu",
        analysisheadline:"Nướu của bạn đang gặp nguy cơ viêm nướu.",
        description: "If you are 50 years and older your gums need extra attention. Plaque if left to accumulate can cause sore gums, gum bleeding and receding gums. Gum disease has also been linked to heart disease and diabetes. Switch your toothpaste to P/S gumexpert. Visit a dentist every six months.",
        localDescription: "Nếu bạn 50 tuổi trở lên, nướu của bạn cần được chăm sóc nhiều hơn. Mảng bám tích tụ có thể gây đau nướu, chảy máu nướu và tụt nướu. Bệnh nướu răng cũng có liên quan đến bệnh tim và tiểu đường. Đổi kem đánh răng của bạn sang P/S gumexpert. Đến nha sĩ sáu tháng một lần."
      },
      {
        // Both gum recession and shaky tooth
        conditions: {
          hasGumRecession: true,
          hasShakyTooth: true
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "Receding gums can signal gum disease, which damages gum tissue and bone. As it progresses, gums pull away from teeth. Please consult a dentist for appropriate treatment. Switch your toothpaste to P/S gum expert.",
        localDescription:"Nướu tụt có thể báo hiệu bệnh nướu răng, gây tổn thương mô nướu và xương. Khi bệnh tiến triển, nướu răng sẽ tách khỏi răng. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị thích hợp. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Either gum recession or shaky tooth
        conditions: {
          or: ['hasGumRecession', 'hasShakyTooth']
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "Receding gums can signal gum disease, which damages gum tissue and bone. As it progresses, gums pull away from teeth.  Please cons ult a dentist for appropriate treatment.Switch your toothpaste to P/S gum expert.",
        localDescription:"Nướu tụt có thể báo hiệu bệnh nướu răng, gây tổn thương mô nướu và xương. Khi bệnh tiến triển, nướu sẽ tách khỏi răng. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị thích hợp. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Gum inflammation or bleedin
        conditions: {
          or: ['hasGumInflammation', 'hasGumBleeding']
        },
        title: "Gingivitis",
        localTitle:"Viêm nướu",
        analysisheadline:"Nướu của bạn đang gặp nguy cơ viêm nướu.",
        description: "Plaque at the gum line increases the risk of gingivitis. Bacteria in plaque cause gum inflammation leading to redness, swelling, and bleeding. Reverse gingivitis by switching to P/S Gumexpert toothpaste and visiting a dentist every six months.",
        localDescription:"Mảng bám ở đường viền nướu tăng nguy cơ viêm nướu. Vi khuẩn trong mảng bám gây ra tình trạng đỏ, sưng và chảy máu. Ngăn ngừa và đẩy lùi bệnh nướu răng sớm bằng cách chải răng hai lần mỗi ngày với kem đánh răng P/S Chuyên gia Chăm sóc nướu và đi khám nha sĩ sáu tháng một lần."
      },
      {
        // Plaque
        conditions: {
          hasPlaque: true
        },
        title: "Gingivitis",
        localTitle:"Viêm nướu",
        analysisheadline:"Nướu của bạn đang gặp nguy cơ viêm nướu.",
        description: "Plaque at the gum line increases the risk of gingivitis. Bacteria in plaque cause redness, swelling, and bleeding. Prevent and reverse early gum disease by switching to P/S Gumexpert toothpaste and visiting a dentist every six months.",
        localDescription:"Mảng bám ở đường viền nướu tăng nguy cơ viêm nướu. Vi khuẩn trong mảng bám gây ra tình trạng đỏ, sưng và chảy máu. Nếu không được quan tâm đúng cách, tình trạng này có thể dẫn đến tụt nướu và mất răng. Ngăn ngừa và đẩy lùi bệnh nướu răng sớm bằng cách chải răng hai lần mỗi ngày với kem đánh răng P/S Chuyên gia Chăm sóc nướu và đi khám nha sĩ sáu tháng một lần."
      },
      {
        // Diabetes
        conditions: {
          hasDiabetes: true
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If you are suffering from diabetes you need to take extra care in making sure that your gums are healthy and clean plaque thoroughly. Visit your dentist for expert advice. Switch your toothpaste to P/S gum expert.",
        localDescription:"Nếu bạn bị tiểu đường, bạn cần phải đặc biệt cẩn thận để đảm bảo nướu răng khỏe mạnh và làm sạch mảng bám kỹ lưỡng. Hãy đến gặp nha sĩ để được tư vấn chuyên môn. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Diabetes with shakytooth and gum ression
        conditions: {
          hasDiabetes: true,
          hasGumRecession: true,
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If plaque is left to accumulate , gingivitis may progress to advanced gum diseaseYhis involves irreversible damage to the gums and bone supporting your teeth that causes gum recession and shaky teeth,  The condition may worsen if you have diabetes . Please consult a dentist for appropriate treatment.Switch your toothpaste to P/S gum expert.",
        localDescription:"Nếu mảng bám tích tụ, viêm nướu có thể tiến triển thành bệnh nướu răng nặng hơn. Bệnh này liên quan đến tổn thương không thể phục hồi ở nướu và xương hỗ trợ răng, gây ra tình trạng tụt nướu và răng lung lay. Tình trạng này có thể trở nên tồi tệ hơn nếu bạn bị tiểu đường. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị thích hợp. Đổi kem đánh răng của bạn sang P/S Gum Expert."
      },
      {
        // Diabetes with shakytooth and gum ression
        conditions: {
          hasDiabetes: true,
          hasShakyTooth: true,
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If plaque is left to accumulate , gingivitis may progress to advanced gum diseaseYhis involves irreversible damage to the gums and bone supporting your teeth that causes gum recession and shaky teeth,  The condition may worsen if you have diabetes . Please consult a dentist for appropriate treatment.Switch your toothpaste to P/S gum expert.",
        localDescription:"Nếu mảng bám tích tụ, viêm nướu có thể tiến triển thành bệnh nướu răng nặng hơn. Bệnh này liên quan đến tổn thương không thể phục hồi ở nướu và xương hỗ trợ răng, gây ra tình trạng tụt nướu và răng lung lay. Tình trạng này có thể trở nên tồi tệ hơn nếu bạn bị tiểu đường. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị thích hợp. Đổi kem đánh răng của bạn sang P/S Gum Expert."
      },

      {
        // Dental work + Diabetes
        conditions: {
          hasDentalWork: true,
          hasDiabetes: true
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "If you are suffering from diabetes and you have braces/crowns/implants, you may be at greater risk of gingivitis progressing to advanced gum disease. You need to take extra care in making sure that your gums are healthy and clean plaque thoroughly. Visit your dentist for expert advice. Switch your toothpaste to P/S gum expert.",
        localDescription:"Nếu bạn bị tiểu đường và bạn niềng răng/mão răng/trám răng, bạn có thể có nguy cơ cao bị viêm nướu tiến triển thành bệnh nướu răng nặng hơn. Bạn cần phải hết sức cẩn thận để đảm bảo nướu răng của bạn khỏe mạnh và làm sạch mảng bám kỹ lưỡng. Hãy đến gặp nha sĩ để được tư vấn chuyên môn. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Dental work + Gum recession
        conditions: {
          hasDentalWork: true,
          hasGumRecession: true
        },
        title: "Advanced Gum Disease",
        localTitle:"Bệnh nướu răng nghiêm trọng ",
        analysisheadline:"Bạn có nguy cơ mắc bệnh nướu răng nghiêm trọng",
        description: "Receding gums can signal gum disease, which damages gum tissue and bone. As it progresses, gums pull away from teeth. Please consult a dentist for appropriate treatment. Switch your toothpaste to P/S gum expert.",
        localDescription:"Nướu tụt có thể báo hiệu bệnh nướu răng, gây tổn thương mô nướu và xương. Khi bệnh tiến triển, nướu răng sẽ tách khỏi răng. Vui lòng tham khảo ý kiến ​​nha sĩ để được điều trị thích hợp. Đổi kem đánh răng của bạn sang P/S gum expert."
      },
      {
        // Just dental work
        conditions: {
          hasDentalWork: true
        },
        title: "Gingivitis",
        localTitle:"Viêm nướu",
        analysisheadline:"Nướu của bạn đang gặp nguy cơ viêm nướu.",
        description: "Dental plaque can accumulate around crowns, braces, and implants, increasing the risk of gingivitis. Gums may darken, swell, and bleed. Prevent gingivitis by switching to P/S Gumexpert toothpaste and visiting a dentist every six months.",
        localDescription:"Mảng bám răng có thể tích tụ xung quanh mão răng, niềng răng và răng được cấy ghép, gây tăng nguy cơ viêm nướu. Nướu có thể bị thâm, sưng và chảy máu. Ngăn ngừa viêm nướu bằng cách chải dọc theo đường viền nướu hai lần mỗi ngày với kem đánh răng P/S Chuyên gia Chăm sóc nướu và đi khám nha sĩ sáu tháng một lần."
      },
      {
        // Default - Healthy Gums
        conditions: {},
        title: "Healthy Gums",
        localTitle:"Nướu khỏe mạnh",
        analysisheadline:"Bạn có thể ít gặp nguy cơ mắc bệnh nướu răng.",
        description: "Continue prevent gingivitis and maintain healthy gums by brushing along the gum line twice daily with P/S Gum Expert toothpaste. Visit a dentist every six months.",
        localDescription:"Liên tục ngăn ngừa viêm nướu và duy trì nướu khỏe mạnh bằng cách chải dọc theo đường viền nướu hai lần mỗi ngày với kem đánh răng P/S Chuyên gia Chăm sóc nướu. Đi khám nha sĩ sáu tháng một lần.",
      }
    ],
    
    // Helper method to determine risk level from a title
    getRiskLevel: (title) => {
      if (title.includes("Advanced Gum Disease") || title.includes("Advanced gum disease")) {
        return "Advanced Gum Disease";
      } else if (title.includes("Gingivitis")) {
        return "Gingivitis";
      } else {
        return "Healthy Gums";
      }
    }
  };